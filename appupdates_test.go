package main

import (
	"fmt"
	"net/http"
	"strings"
	"testing"
)

func TestImageUpdate(t *testing.T) {
	old := "sha256:" + strings.Repeat("a", 64)
	latest := "sha256:" + strings.Repeat("b", 64)
	for _, tc := range []struct{ name, local, remote, want string }{
		{"same", old, old, "current"},
		{"changed", old, latest, "available"},
		{"no local digest", "", latest, "unknown"},
		{"invalid response", old, "", "unknown"},
		{"registry unavailable", old, "error", "unknown"},
	} {
		t.Run(tc.name, func(t *testing.T) {
			d := &dockerClient{API: "/v1.44", HTTP: &http.Client{Transport: roundTripFunc(func(r *http.Request) (*http.Response, error) {
				if r.Method != "GET" {
					t.Fatal(r.Method)
				}
				switch r.URL.Path {
				case "/v1.44/images/" + old + "/json":
					return fakeResponse(200, fmt.Sprintf(`{"RepoDigests":["repo@%s"]}`, tc.local)), nil
				case "/v1.44/distribution/ghcr.io/org/app:latest/json":
					if tc.remote == "error" {
						return fakeResponse(503, ""), nil
					}
					return fakeResponse(200, fmt.Sprintf(`{"Descriptor":{"digest":"%s"}}`, tc.remote)), nil
				default:
					t.Fatal(r.URL.Path)
					return nil, nil
				}
			})}}
			if got := d.imageUpdate("ghcr.io/org/app:latest", old); got != tc.want {
				t.Fatalf("got %s, want %s", got, tc.want)
			}
		})
	}
}
