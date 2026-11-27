import { expect, test } from "../fixtures"

// A select inside a scroll area must not add a second scrollbar to the scroll
// container around that area. The hidden form input is anchored to the start
// of its containing block, so it cannot lengthen it. See #1108.

test("a select in a scroll area does not lengthen the outer scroll container", async ({
  page,
  open,
  framework,
}) => {
  test.skip(
    framework.startsWith("web"),
    "Web components render no hidden form input."
  )
  await open("select")
  const outer = await page.evaluate(() => {
    const input = document.querySelector<HTMLTextAreaElement>(
      'textarea[aria-hidden="true"]'
    )
    if (!input) return null
    const pageEl = document.createElement("div")
    pageEl.style.cssText = "position:relative;height:320px;overflow-y:auto"
    const panel = document.createElement("div")
    panel.style.cssText = "height:100%;overflow-y:auto"
    const padded = document.createElement("div")
    padded.style.cssText = "padding:16px"
    const spacer = document.createElement("div")
    spacer.style.cssText = "height:600px"
    padded.append(spacer, input)
    panel.append(padded)
    pageEl.append(panel)
    document.body.append(pageEl)
    return {
      scrollHeight: pageEl.scrollHeight,
      clientHeight: pageEl.clientHeight,
    }
  })
  expect(outer).not.toBeNull()
  expect(outer!.scrollHeight).toBe(outer!.clientHeight)
})

test("a select in a scroll area does not lengthen the outer scroll container in right to left", async ({
  page,
  open,
  framework,
}) => {
  test.skip(
    framework.startsWith("web"),
    "Web components render no hidden form input."
  )
  await open("select", { dir: "rtl" })
  const outer = await page.evaluate(() => {
    const input = document.querySelector<HTMLTextAreaElement>(
      'textarea[aria-hidden="true"]'
    )
    if (!input) return null
    const pageEl = document.createElement("div")
    pageEl.style.cssText = "position:relative;height:320px;overflow-y:auto"
    const panel = document.createElement("div")
    panel.style.cssText = "height:100%;overflow-y:auto"
    const padded = document.createElement("div")
    padded.style.cssText = "padding:16px"
    const spacer = document.createElement("div")
    spacer.style.cssText = "height:600px"
    padded.append(spacer, input)
    panel.append(padded)
    pageEl.append(panel)
    document.body.append(pageEl)
    return {
      scrollHeight: pageEl.scrollHeight,
      clientHeight: pageEl.clientHeight,
    }
  })
  expect(outer).not.toBeNull()
  expect(outer!.scrollHeight).toBe(outer!.clientHeight)
})
