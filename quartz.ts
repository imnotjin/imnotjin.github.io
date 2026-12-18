import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import * as Component from "./quartz/components"
import { Graph } from "@quartz-community/graph"
import { TableOfContents } from "@quartz-community/table-of-contents"
import { Backlinks } from "@quartz-community/backlinks"

const config = await loadQuartzConfig()
export default config

const isHome = (props: { fileData: { slug?: string } }) => props.fileData.slug === "index"

// The home page links only to the three sections, so its usual depth-1 graph shows just those.
// Give it a graph of the whole site instead; every other page keeps the normal local graph.
export const layout = await loadQuartzLayout({
  byPageType: {
    content: {
      right: [
        Component.ConditionalRender({
          component: Graph({ localGraph: { depth: -1, scale: 0.6, centerForce: 0.3 } }),
          condition: isHome,
        }),
        Component.ConditionalRender({
          component: Graph(),
          condition: (props) => !isHome(props),
        }),
        TableOfContents(),
        Backlinks(),
      ],
    },
  },
})
