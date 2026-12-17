"use strict"

// adapted from https://vuejs.org/guide/reusability/composables.html
// usage:
// import { useFetch } from "@composables/useFetch"
// const { result, error, loading } = useFetch("https://tempuri.com/mydata.json")
import { toValue } from "vue"

const defaultConfig = {
  method: "GET",
  headers: {
    "Accept": "application/json"
  },
  success: (data: Array<any>) => data,
  error: (msg: string) => console.error(msg),
  complete: (msg: string) => console.log(msg)
}

export const fetchData = (url: URL | string, config={}) => {
  const options = Object.assign({}, defaultConfig, config)
  
    fetch(toValue(url), {
      method: options.method || "GET",
      headers: options.headers || { "Accept": "application/json" }
    })
      .then((res) => res.json())
      .then((json) => options.success(json))
      .catch((err) => options.error(err.message))
      .finally(() => options.complete("Fetch completed"))
}
