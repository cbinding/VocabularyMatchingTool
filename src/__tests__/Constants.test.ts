// TODO: unit tests..
"use strict"

import { describe, test, expect } from "vitest"
import { ns, uri_skos, LocaleDisplay } from "../composables/Constants"

describe("LocaleDisplay", () => {
  test("test one example namespace", () => {
    expect(LocaleDisplay.LOCALE_FIRST).toStrictEqual("LOCALE_FIRST")
  })
})

describe("ns", () => {
  test("test one example namespace", () => {
    expect(ns.SKOS).toStrictEqual("http://www.w3.org/2004/02/skos/core#")
  })
})

describe("uri_skos", () => {
  test("test one example URI", () => {
    expect(uri_skos.CONCEPT).toStrictEqual("http://www.w3.org/2004/02/skos/core#Concept")
  })
})