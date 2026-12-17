import { reactive, onMounted, onUnmounted, getCurrentInstance } from 'vue'

export function useMapStorageCache<K, V>(key: string, maxEntries: number = 100, clearFirst: boolean=false) {
  
  // temp delete old (incompatible) cached items from localstorage
  // we won't need this in future but need to expunge old items
  // following Getty change to API and new use of LinkedArt model
  const storedAppVersion = localStorage?.getItem("storedAppVersion") || "0.0.0"
  if(storedAppVersion < "2.1.1") {
    localStorage?.removeItem("aatsearchresults")
    localStorage?.removeItem("aatconceptdetails")
    localStorage?.setItem("storedAppVersion", "2.1.1")
  }
  
  const trim = (entries: [K, V][]): [K, V][] => maxEntries > 0 ? entries.slice(-maxEntries) : entries
  
  // 1. Load initial entries safely
  const load = (): [K, V][] => {
    try {
      const raw = localStorage?.getItem(key)
      const parsed = raw ? JSON.parse(raw) : []
      return Array.isArray(parsed) ? trim(parsed) : []
    } catch {
      return []
    }
  }

  const cache = reactive(new Map<K, V>(load())) as Map<K, V>
  
  // 2. Save current state to localStorage
  const flush = () => {
    try {
      const entries = trim([...cache])
      localStorage?.setItem(key, JSON.stringify(entries))

    } catch (err) {
      console.error(`Failed to save cache "${key}":`, err)
    }
  }

  const clear = () => {
    cache.clear()
    localStorage?.removeItem(key)
  }
  if(clearFirst) clear()

  // 3. Auto-flush when hiding/leaving the page or unmounting
  const onHide = () => {
    if (document.visibilityState === 'hidden') flush()
  }

  const addListeners = () => {
    document.addEventListener('visibilitychange', onHide)
    window.addEventListener('pagehide', flush)
  }

  const removeListeners = () => {
    document.removeEventListener('visibilitychange', onHide)
    window.removeEventListener('pagehide', flush)
    flush()
  }

  // Only register Vue lifecycle hooks if called inside a component's setup()
  if (getCurrentInstance()) {
    onMounted(addListeners)
    onUnmounted(removeListeners)
  } else {
    // Otherwise (e.g. inside a Pinia store or utility file), attach immediately
    addListeners()
  }


  return { cache, flush, clear }
}
