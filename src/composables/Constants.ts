/*
=============================================================================
Package : VocabularyMatchingTool
Module  : Constants.ts
Creator : Ceri Binding, University of South Wales / Prifysgol de Cymru
Contact : ceri.binding@southwales.ac.uk
Project : ARIADNEplus
Summary : Constants for consistency and reuse throughout application
Imports : n/a
Example :   
  import { uri_skos } from "@/composables/Constants"
  console.log(uri_skos.CONCEPT) // "http://www.w3.org/2004/02/skos/core#Concept"
License : https://github.com/cbinding/VocabularyMatchingTool/blob/master/LICENSE
=============================================================================
History :   
22/09/2026 CFB Split out to separate script
=============================================================================
*/
"use strict"

export interface StringKeyed {
  [key: string]: string;
}

// how to display LocaleSelect dropdown options
export const LocaleDisplay = Object.freeze({
  LOCALE_FIRST: "LOCALE_FIRST",
  ENGLISH_FIRST: "ENGLISH_FIRST",
  LOCALE_ONLY: "LOCALE_ONLY",
  ENGLISH_ONLY: "ENGLISH_ONLY",
})


// usage: 
// import { ns } from "@/composables/URI"
// console.log(ns.SKOS) 
// "http://www.w3.org/2004/02/skos/core#"
export const ns = Object.freeze({
  RDF: "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
  RDFS: "http://www.w3.org/2000/01/rdf-schema#",
  DC: "http://purl.org/dc/elements/1.1/",
  DCTERMS: "http://purl.org/dc/terms/",
  OWL: "http://www.w3.org/2002/07/owl#",
  XML: "http://www.w3.org/XML/1998/namespace",
  SKOS: "http://www.w3.org/2004/02/skos/core#",
  XL: "http://www.w3.org/2008/05/skos-xl#", 
  GVP: "http://vocab.getty.edu/ontology#",
  LUC: "http://www.ontotext.com/owlim/lucene#",
  AAT: "http://vocab.getty.edu/aat/",
  CRM: "http://www.cidoc-crm.org/cidoc-crm/"
})


// usage: 
// import { uri_skos } from "@/composables/URI"
// console.log(uri_skos.CONCEPT)
// "http://www.w3.org/2004/02/skos/core#Concept"
export const uri_skos = Object.freeze({
  // entities
  COLLECTABLEPROPERTY: `${ns.SKOS}CollectableProperty`,
  COLLECTION: `${ns.SKOS}Collection`,
  CONCEPT: `${ns.SKOS}Concept`,
  CONCEPTSCHEME: `${ns.SKOS}ConceptScheme`,
  ORDEREDCOLLECTION: `${ns.SKOS}OrderedCollection`,
  // properties
  ALTLABEL: `${ns.SKOS}altLabel`,
  ALTSYMBOL: `${ns.SKOS}altSymbol`,
  BROADER: `${ns.SKOS}broader`,
  CHANGENOTE: `${ns.SKOS}changeNote`,
  DEFINITION: `${ns.SKOS}definition`,
  EDITORIALNOTE: `${ns.SKOS}editorialNote`,
  EXAMPLE: `${ns.SKOS}example`,
  HASTOPCONCEPT: `${ns.SKOS}hasTopConcept`,
  HIDDENLABEL: `${ns.SKOS}hiddenLabel`,
  HISTORYNOTE: `${ns.SKOS}historyNote`,
  INSCHEME: `${ns.SKOS}inScheme`,
  ISPRIMARYSUBJECTOF: `${ns.SKOS}isPrimarySubjectOf`,
  ISSUBJECTOF: `${ns.SKOS}isSubjectOf`,
  MEMBER: `${ns.SKOS}member`,
  MEMBERLIST: `${ns.SKOS}memberList`,
  NARROWER: `${ns.SKOS}narrower`,
  NOTE: `${ns.SKOS}note`,
  PREFLABEL: `${ns.SKOS}prefLabel`,
  PREFSYMBOL: `${ns.SKOS}prefSymbol`,
  PRIMARYSUBJECT: `${ns.SKOS}primarySubject`,
  RELATED: `${ns.SKOS}related`,
  SCOPENOTE: `${ns.SKOS}scopeNote`,
  SEMANTICRELATION: `${ns.SKOS}semanticRelation`,
  SUBJECT: `${ns.SKOS}subject`,
  SUBJECTINDICATOR: `${ns.SKOS}subjectIndicator`,
  SYMBOL: `${ns.SKOS}symbol`,
  // mapping properties
  BROADMATCH: `${ns.SKOS}broadMatch`,
  CLOSEMATCH: `${ns.SKOS}closeMatch`,
  EXACTMATCH: `${ns.SKOS}exactMatch`,
  NARROWMATCH: `${ns.SKOS}narrowMatch`,
  RELATEDMATCH: `${ns.SKOS}relatedMatch`,
})


