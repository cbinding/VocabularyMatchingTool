<script setup lang="ts">
	import { ref, watch } from "vue"
	import { aatSearch, type AatSearchResult } from "@/composables/aatSearch"
	
	const props = defineProps({
        searchFor: { type: String, default: "" },
		limit: { type: Number, default: 25 },
		offset: { type: Number, default: 0 }
    })	
	
	const emit = defineEmits(['conceptSelected'])
	
	const loading = ref<boolean>(false)
	const results = ref<Array<AatSearchResult>>([])
	
    const styles = {
        width: 		'100%',
        height: 	'200px',
        border: 	'1px solid lightgray',
        padding: 	'5px',
        margin: 	'0px',
        cursor: 	'pointer',
        overflow: 	'scroll'
	}
	
	watch(() => props.searchFor, (newValue) => { getData(newValue || "") }, {}) 
	
	const conceptSelected = (evt: any) => emit('conceptSelected', { uri: evt.target.href, label: evt.target.innerText })
        
	const getData = (searchTerm: string = ""): void => {
		loading.value = true
		aatSearch(searchTerm, {
			limit: props.limit,				
			offset: props.offset,
			success: (data: Array<AatSearchResult>) => { 
				results.value = data 
			},
			error: (msg: string) => { 
				results.value = [] 
				loading.value = false
			},
			complete: (msg: string) => { 
				loading.value = false 
			}
		})			
	}	
	
</script>

<template>
	<div class='usw-aat-search-results'>
		
		<ul id='aat-search-results' :style='styles'>
			<Transition name="fader">
				<div v-if="loading" class="loader">
					<i class="spinner fas fa-spinner" style='font-size:36px;color:black'/>
					<div>loading</div>
				</div>
			</Transition>
			<li v-for='(item, key) in results' >
				<a target='_blank'
                    :title='item.scopeNote'
                    :href='item.identifier'
					@click.prevent='conceptSelected'><i class="fas fa-tag"></i>&nbsp;{{ item.prefLabel }}</a>		
					<!--<span v-if="item.altLabels?.length > 0">&nbsp;{{ `[${item.altLabels.join("; ")}]` }}</span>-->	
			</li>
        </ul>
		<div class='u-pull-right'>{{ results?.length }}&nbsp;results</div>
	</div>
</template>

<style scoped>
.loader {	
	position: relative;
	left: 0;
	top: 0;
	width: 		100%;
	height: 	100%;
	background: gray;
	opacity: 	0.5;
	text-align: center;
	vertical-align: middle;
	padding: 	0;
    margin: 	-5px;
	border:		0;
}

.spinner {
	position: relative;
	top: 40%;
	margin:auto;
}

.fader-enter-active,
.fader-leave-active {
  transition: opacity 0.25s ease;
}

.fader-enter-from,
.fader-leave-to {
  opacity: 0;
  transition: opacity 0.1s ease;
}
</style>

