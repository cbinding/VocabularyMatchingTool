import {type Ref} from "vue"
import {fetchData } from "@/composables/fetchData"
import { useMapStorageCache } from '@/composables/useMapStorageCache'
import { isExternalModule } from "typescript"

type AatSearchResult = {
	identifier: string,		
	prefLabel: string,
    altLabels: string[],
	scopeNote: string,
	parentString: string
}

const { cache, flush, clear } = useMapStorageCache<string, AatSearchResult[]>("aatsearchresults", 500, false)

const defaults = {
	offset: 0, 
	limit: 25,
    success: (data: Array<AatSearchResult>) => { console.log(data?.length) },	// default callback
    error: (msg: string) => { console.log(msg) },		// default callback
    complete: (msg: string) => { console.log(msg) }		// default callback
} 	// end defaults


//export function aatTypeAheadSearch(term: string, options = {}) {
	//const opts = Object.assign({}, defaults, options || {})
	//TODO...
//}


const aatSearch = (term: string, options = {}): void => {
	const cleanTerm = term.trim().toLowerCase()	
	const opts = Object.assign({}, defaults, options || {})

	// check previously cached data first 
    let cachedResult = cache.get(cleanTerm)

	// return cached results via callback functions
	if(cachedResult) {		
		opts.success(cachedResult)
		opts.complete(`aatSearch: complete: results from cache for '${term}'`)
		return	
	}	

	// not in cache so build search URL
    const url: URL = new URL("https://www.getty.edu/research/vocabularies/api/aat/search")
    url.searchParams.append("q", term.trim())
    url.searchParams.append("from", opts.offset.toString())
    url.searchParams.append("size", opts.limit.toString())

	// retrieve data via search URL 
	fetchData(url, {
		success: (data: any) => {
			const resultItems = ((data || {}).data || [])

			// extract and transform relevant data from search results into AatSearchResult[]
			const results: AatSearchResult[] = resultItems.map((item: any) => {
				return {
					identifier: "http://vocab.getty.edu/" + (item.id || ""),
					prefLabel: item.primary_name || "",
					scopeNote: item.description || "",
					altLabels: item.all_names || [],
					parentString: item.broader_terms?.map((term: any) => term.primary_name || "").join(", ") || ""
				}
			})

			// add results to cache for next time
			cache.set(cleanTerm, results)
			
			// return results via callback functions
			opts.success(results)			
		},
		error: (msg: string) => opts.error(`aatSearch: error: ${msg}`),
		complete: (msg:string) => opts.complete(`aatSearch: complete: ${msg}`),
	})	
}

export { aatSearch, type AatSearchResult }