# Finishing this entry

`POSTS.json` currently holds a placeholder address. It is not a real entry
and must never be submitted as-is.

To finish:

1. Pick up to four distinct pool posts from @makefunai, each with an id at
   or above the floor 2130763312912814529.
2. From one public X account, publish a quote or reply for each chosen
   pool post, and like each of those pool posts from the same account.
3. Replace the placeholder in `POSTS.json` with the real x.com URLs of
   those published posts, keeping the same `{"posts": [...]}` shape.
4. Run `main.ts` twice into two separate output directories.
5. Confirm both outputs are byte-identical to `POSTS.json` (for example,
   by comparing their sha256 hashes) and that each run exits silently
   with code 0.

Only then is the entry ready to bundle and submit.
