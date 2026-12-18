import fs from "node:fs"
import path from "node:path"
import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import * as Component from "./quartz/components"
import { Graph } from "@quartz-community/graph"
import { TableOfContents } from "@quartz-community/table-of-contents"
import { Backlinks } from "@quartz-community/backlinks"

const config = await loadQuartzConfig()
export default config

const isHome = (props: { fileData: { slug?: string } }) => props.fileData.slug === "index"

/** Number of Markdown notes in the content folder (`-d`/`--directory`, default `content`). */
function countNotes(): number {
  const args = process.argv
  const flag = args.findIndex((a) => a === "-d" || a === "--directory")
  const dir = flag >= 0 && args[flag + 1] ? args[flag + 1] : "content"
  let count = 0
  const walk = (d: string) => {
    for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) continue
      const p = path.join(d, entry.name)
      if (entry.isDirectory()) walk(p)
      else if (entry.name.endsWith(".md")) count++
    }
  }
  try {
    walk(dir)
  } catch {
    return 0
  }
  return count
}

// The graph has no zoom-to-fit, and its `scale` option only affects labels, so the home graph is
// kept inside its box by the layout itself: `enableRadial` pulls nodes toward a circle sized to
// the box, and the push between nodes is eased off as notes are added (tuned with 76 and 226
// notes: 76 fills the box, 226 fits with the plugin defaults of 0.5 and 30).
const spread = Math.min(1, Math.sqrt(76 / Math.max(countNotes(), 1)))
const homeGraphRepel = Math.max(0.3, 1 * spread)
const homeGraphLinkDistance = Math.max(20, 45 * spread)

// The home page links only to the three sections, so its usual depth-1 graph shows just those.
// On the home page, show a large graph of the whole site below the content instead (its height
// is set in quartz/styles/custom.scss); every other page keeps the normal local graph on the right.
export const layout = await loadQuartzLayout({
  byPageType: {
    content: {
      right: [
        Component.ConditionalRender({
          component: Graph(),
          condition: (props) => !isHome(props),
        }),
        TableOfContents(),
        Backlinks(),
      ],
      afterBody: [
        Component.ConditionalRender({
          component: Graph({
            localGraph: {
              depth: -1,
              enableRadial: true,
              repelForce: homeGraphRepel,
              linkDistance: homeGraphLinkDistance,
            },
          }),
          condition: isHome,
        }),
      ],
    },
  },
})
