package main

import (
	"encoding/json"
	"net/url"
	"path/filepath"
	"regexp"
	"strings"
	"sync"
	"time"
)

type imageCheckCache struct {
	sync.Mutex
	entries map[string]imageCheck
	workers chan struct{}
}

type imageCheck struct {
	status string
	until  time.Time
}

var imageDigest = regexp.MustCompile(`^sha256:[a-f0-9]{64}$`)

// Use the deployed Compose file, just like upgradeApp. A tag may already
// point to a newer local image, so inspect the container's immutable ID.
func (a *agent) appUpdateStatus(app appRecord, containers []container) string {
	var config struct {
		Services map[string]struct{ Image string }
	}
	if loadJSON(filepath.Join(a.appDir(app.ID), "compose.json"), &config) != nil || len(config.Services) == 0 {
		return "unknown"
	}
	status := "current"
	for service, spec := range config.Services {
		result := "unknown"
		for _, c := range containers {
			if c.Project == appProject(app) && !c.Oneoff && c.Service == service {
				result = a.checkImage(spec.Image, c.imageID)
				break
			}
		}
		if result == "available" {
			return result
		}
		if result == "checking" || status == "current" {
			status = result
		}
	}
	return status
}

func (a *agent) checkImage(ref, id string) string {
	if ref == "" || !imageDigest.MatchString(id) {
		return "unknown"
	}
	cache := &a.imageChecks
	cache.Lock()
	defer cache.Unlock()
	if cache.entries == nil {
		cache.entries = make(map[string]imageCheck)
		cache.workers = make(chan struct{}, 3)
	}
	key := ref + "@" + id
	now := time.Now()
	if entry, ok := cache.entries[key]; ok && (entry.status == "checking" || now.Before(entry.until)) {
		return entry.status
	}
	for k, v := range cache.entries {
		if v.status != "checking" && !now.Before(v.until) {
			delete(cache.entries, k)
		}
	}
	cache.entries[key] = imageCheck{status: "checking"}
	go func() {
		cache.workers <- struct{}{}
		status := a.docker.imageUpdate(ref, id)
		<-cache.workers
		ttl := time.Hour
		if status == "unknown" {
			ttl = 5 * time.Minute
		}
		cache.Lock()
		cache.entries[key] = imageCheck{status, time.Now().Add(ttl)}
		cache.Unlock()
	}()
	return "checking"
}

func (d *dockerClient) imageUpdate(ref, id string) string {
	var local struct{ RepoDigests []string }
	raw, err := d.call("GET", "/images/"+id+"/json", nil)
	if err != nil || json.Unmarshal(raw, &local) != nil || len(local.RepoDigests) == 0 {
		return "unknown"
	}
	var remote struct{ Descriptor struct{ Digest string } }
	raw, err = d.call("GET", "/distribution/"+url.PathEscape(ref)+"/json", nil)
	if err != nil || json.Unmarshal(raw, &remote) != nil || !imageDigest.MatchString(remote.Descriptor.Digest) {
		return "unknown"
	}
	status := "unknown"
	for _, repo := range local.RepoDigests {
		_, digest, ok := strings.Cut(repo, "@")
		if !ok || !imageDigest.MatchString(digest) {
			continue
		}
		if digest == remote.Descriptor.Digest {
			return "current"
		}
		status = "available"
	}
	return status
}
