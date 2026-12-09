# House 03 mobile / desktop performance

The entry gate for living/dining is the furnished reception model, structural envelope (walls, floors, soffits and complete stairs), lighting and circulation data. Architectural geometry stays visible as soon as the cover is dismissed, even if other rooms' furniture is blocked. Only separate room furnishings are deferred; paths and direct links request them before crossing into a room. Grounds planting is prepared after the initial indoor frame. Do not swap in screenshots or remove furniture to make entry look ready.

Both mouse buttons use hold-to-look with the mouse direction on desktop; a short left click still selects the floor. Touch drags continue to grab the view. Verify both mouse directions and release with `sa-architecture/tools/showroom/verify-hold-look.mjs`; keyboard arrows do not exercise this path. The two quality controls share one preference; the cover control must work before the first 3D frame. Both device classes adapt to sustained slow frames. Smooth uses a cheaper shadow filter and avoids the extra mirror pass. Desktop Sharp retains live mirrors. Hidden upper furniture must be visible again at the stairs and landings, not just after entering the next room.

Authoring tests: `sa-architecture/tools/showroom/verify-fast-arrival.mjs`, `sa-architecture/verify-house-circulation.mjs`, `sa-architecture/verify-bathroom-privacy.mjs`, and `sa-architecture/verify-working-lift.mjs --touch`. The cold-wall test `sa-architecture/tools/showroom/verify-permanent-envelope.mjs` stalls the deferred rooms to test first-frame walls and stair treads. Both halves of the ground-floor file come from `sa-architecture/tools/showroom/pack-permanent-envelope.mjs`. The paired cold-load benchmark needs BASELINE_URL (unmodified deployed site or local source) and PREVIEW_URL. It applies 5 Mb/s and 85 ms latency in Chromium. It is a lab comparison, not an iPad frame-rate claim.

Asset reductions were generated with `sa-architecture/tools/showroom/pack-fast-arrival.mjs` from the prior reviewed baseline GLBs. Chair and sofa retain their source and fit, and their models have fewer triangles. Three.js r187 is unchanged in version/API: its two existing module files were minified separately with esbuild (`--minify --keep-names --format=esm --legal-comments=inline`), leaving their MIT notices and relative import intact.

## Joinery and view through the glazing

Reception bronze framing and painted trim use a wider version of their original
edge profile. `scripts/author-house03-bevels.mjs` changes only the relevant
positions in a copy of the original GLB; it keeps bounds, normals, indices,
textures and colliders. The source can be obtained from the prior reviewed
revision. The asset adds 1,164 bytes and no triangles.

Desktop Auto and Sharp request native multisampling at context creation.
Touch devices and desktop Smooth selected before entry use single sampling.
The existing adaptive pixel limits are unchanged. Tree foliage leans on a
distance-biased sample of the existing atlas, not a fullscreen blur. Mobile
reduces distant foliage geometry and skips shadow casting for the distant hillside canopy;
positions and near garden objects stay in place. The architectural floor model
continues to use its original vegetation.

`scripts/verify-house03-soft-edges.mjs` checks matched camera views, actual
sample counts, draw calls, triangles and first-use GLB bytes, then exercises
mouse and touch controls. It compares the same Auto render tier in Chromium.
The 390×844 and 1024×768 touch profiles both retain their prior pixel and
draw-call counts; sampled foliage triangles fall from 39,276 to 30,776.
These are lab counts, not device FPS or Safari results.

## Stair circulation and deferred scene work

Both stair flights and all three landings are in the permanent shell. A
walking route can start on that shell while the nearest upper floor loads,
and only a furnished room threshold waits for its own pack. Approaching the
next flight requests its furnishings early. A first-floor room never requires
the second floor, and a direct second-floor link does not fetch first-floor or
garden-level furnishings. Doorways, stairs and collision data are unchanged.

Non-straight route planning uses a lazy module worker with the same navigation
grid and a main-thread fallback. Optional scene assembly and shadow refreshes
wait for the end of active look input; where parallel shader compilation is
supported, deferred groups are prewarmed within a bounded wait. The camera
does not wait for GLB transfers. Genuine room transitions still have a
loading notice if the visitor reaches the door before the furnishings.

`node scripts/verify-house03-streaming.mjs <preview> <baseline>` pauses actual
floor requests. The new visitor can use WASD, touch-look and walk to 1/F
landing while the first-floor model is paused. Other tests cover entering
after that request resumes and loading only 2/F for a bathroom deep link.
