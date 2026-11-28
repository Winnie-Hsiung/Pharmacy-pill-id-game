/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-afac4cd2'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "registerSW.js",
    "revision": "402b66900e731ca748771b6fc5e7a068"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "af1284ebbc7b55a9f82456a80f1a4014"
  }, {
    "url": "pwa-512x512.png",
    "revision": "af1284ebbc7b55a9f82456a80f1a4014"
  }, {
    "url": "pwa-192x192.png",
    "revision": "af3414567f0cd68004cafa2aae9def56"
  }, {
    "url": "index.html",
    "revision": "d03ccaf4db6630a3bee8574a56692715"
  }, {
    "url": "icon.svg",
    "revision": "61b2e6cf05f873e38f9090f3fc95f964"
  }, {
    "url": "favicon.ico",
    "revision": "3d6854a0d405bc02cd1ea3882c394bb0"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "85595c920313a111d04ebbf44df19559"
  }, {
    "url": "src/assets/images/rxbench_title_backdrop_1795874596771.jpg",
    "revision": "12af2206c38802878f65577918db7924"
  }, {
    "url": "src/assets/images/rxbench_app_icon_1795877754511.jpg",
    "revision": "7f7da6cb2de40d2c34a1af9ca6ac0a6c"
  }, {
    "url": "assets/rxbench_title_backdrop_1795874596771-DnPzv0lk.jpg",
    "revision": null
  }, {
    "url": "assets/index-CTnmvfw0.js",
    "revision": null
  }, {
    "url": "assets/index-CPKpA1EV.css",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "85595c920313a111d04ebbf44df19559"
  }, {
    "url": "favicon.ico",
    "revision": "3d6854a0d405bc02cd1ea3882c394bb0"
  }, {
    "url": "icon.svg",
    "revision": "61b2e6cf05f873e38f9090f3fc95f964"
  }, {
    "url": "pwa-192x192.png",
    "revision": "af3414567f0cd68004cafa2aae9def56"
  }, {
    "url": "pwa-512x512.png",
    "revision": "af1284ebbc7b55a9f82456a80f1a4014"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "af1284ebbc7b55a9f82456a80f1a4014"
  }, {
    "url": "manifest.webmanifest",
    "revision": "d338420d9fac6350cb0b065552849853"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));
  workbox.registerRoute(/^https:\/\/data\.lhncbc\.nlm\.nih\.gov\/public\/Pills\/.*/i, new workbox.CacheFirst({
    "cacheName": "nih-pill-photos-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 500,
      maxAgeSeconds: 2592000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
