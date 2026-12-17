import { getClassifiedAs, getPrimaryName } from "@thegetty/linkedart.js";
import { fetchData } from "@/composables/fetchData"
import { useMapStorageCache } from '@/composables/useMapStorageCache'

type AatConceptDetails = {
	identifier: string,		
	prefLabel: string,
    altLabels: string[],
	scopeNote?: string,
	parentString?: string
}

const { cache, flush, clear } = useMapStorageCache<string, AatConceptDetails>("aatconceptdetails", 500, false)

const defaults = {
    success: (data: AatConceptDetails | {}) => { console.log(JSON.stringify(data)) },	// default callback
    error: (msg: string) => { console.log(msg) },		// default callback
    complete: (msg: string) => { console.log(msg) }		// default callback
} 	// end defaults


// get ALT terms in the specified language from the JSON-LD data for the concept
const getAlternateTerms = (data: any, lang: string = "en"): Array<string> => {
    const items1: Array<any> = getClassifiedAs(data.identified_by || [], "http://vocab.getty.edu/aat/300417477", { language: lang })
    const items2: Array<any> = getClassifiedAs(data.identified_by || [], "http://vocab.getty.edu/aat/300417478", { language: lang })
    return Array.from(new Set([...items1, ...items2].map((item: any) => item.content || "")))
}


// get note(s) / description(s) in the specified language from the JSON-LD data for the concept
const getDescriptions = (data: any, lang: string = "en"): Array<string> => {
    const items: Array<any> = getClassifiedAs(data.subject_of || [], "http://vocab.getty.edu/aat/300435416", { language: lang })
    return Array.from(new Set(items.map((item: any) => item.content || "")))
}


// get data representing the concept having the specified ID,
// either from the API or from cache of previously retrieved data
// and return it via callback function
const getAatConcept = (id: string, options = {}): void => {
    const cleanID = id.trim().toLowerCase()	
	const opts = Object.assign({}, defaults, options)

    // check previously cached data first 
    let cachedResult = cache.get(cleanID)
    
	// return cached results via callback functions
	if(cachedResult) {
		opts.success(cachedResult)
		opts.complete(`getAatConcept: complete: results from cache for '${id}'`)
		return
	}	

    // Not in cache, so build concept URL and retrieve data via fetchData
    let url: URL
    id = id.replace("http:", "https:").trim()
    if(id.startsWith("https:"))
        url = new URL(`${ id }.json`)
    else
        url = new URL(`https://vocab.getty.edu/aat/${ id }.json`)
    
    fetchData(url, {
		success: (data: any) => {
			// convert resultItem to AatConceptDetails type
            const conceptDetails: AatConceptDetails = {
                identifier: data.id || "",
                //prefLabel: resultItem._label || "",
                prefLabel: getPrimaryName(data) || "",
                altLabels: getAlternateTerms(data, "en") || [], // alternate descriptors (controlled vocabulary)
                scopeNote: getDescriptions(data, "en").join(" ") || "", // scope note (controlled vocabulary)
                parentString: data.broader?.map((term: any) => term._label || "").join(", ") || ""
            }
            // add result to cache for next time
			cache.set(cleanID, conceptDetails)
            
			// return result via callback functions
			opts.success(conceptDetails)			
		},
		error: (msg: string) => opts.error(`getAatConcept: error: ${msg}`),
		complete: (msg:string) => opts.complete(`getAatConcept: complete: ${msg}`)
    })    
}

export { getAatConcept, type AatConceptDetails }