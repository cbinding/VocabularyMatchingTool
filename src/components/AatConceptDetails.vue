<template>
	<div class='usw-aat-concept-details' :style='styles'>
		<Transition name="fader">
			<div v-if="loading" class="loader">
				<i class="spinner fas fa-spinner" style='font-size:36px;color:black'/>
				<div>loading</div>
			</div>
		</Transition>
		<div v-if="conceptURI !=''">See&nbsp;<a target='aat' :href='conceptURI'>{{ conceptURI }}</a></div>
		<span v-if='currentItem.prefLabel !== ""'>
			<i class="fas fa-tag"></i>&nbsp;<strong>{{ currentItem.prefLabel }}</strong> 
			<span v-if="currentItem.altLabels.length > 0">&nbsp;[{{ currentItem.altLabels.join("; ") }}]</span>
			
		</span>		
		<!--<AatConceptRelations :conceptURI='conceptURI' @conceptSelected='conceptSelected'></AatConceptRelations>-->
		<div v-if='currentItem.scopeNote !== ""'><em>{{ currentItem.scopeNote }}</em></div>	
		<div v-if='currentItem.parentString !== ""'><strong>Broader:</strong>&nbsp;<em>{{ currentItem.parentString }}</em></div>
		<!--<AatConceptLabels :conceptURI='conceptURI'></AatConceptLabels>-->			
	</div>	
</template>

<script setup lang="ts">
	import { ref, watch } from "vue"
	import { getAatConcept, type AatConceptDetails } from "@/composables/aatConcept"
	// import AatConceptHierarchy from "@/components/AatConceptHierarchy.vue"
	// import AatConceptLabels from "@/components/AatConceptLabels.vue"
	// import AatConceptRelations from "@/old/AatConceptRelations.vue"
	
	const props = defineProps({
        conceptURI: {
			type: String,
			default: ""
		}
    })

	const loading = ref<boolean>(false)

	const emit = defineEmits(['conceptSelected'])
		
	const emptyItem: AatConceptDetails = Object.freeze({
		identifier: "",
		prefLabel: "",
		altLabels: [],
		scopeNote: "",
		parentString: ""
	})

	const currentItem = ref({ ...emptyItem })
	
    const styles = {
        width: 		'100%',
        height: 	'200px',
        border: 	'1px solid lightgray',
        padding: 	'5px',
        margin: 	'0px',
        cursor: 	'pointer',	
        overflow: 	'scroll'
    }
		

	watch(() => props.conceptURI, (newValue) => {
		//console.log(`AatConceptDetails.vue: watch: conceptURI changed to '${newValue}'`)
		getData(newValue)
	}) 

		
	const conceptSelected = (evt: any) => {
		emit('conceptSelected', evt)
	}
      	
	const getData = (uri: string) => {
		loading.value = true
		getAatConcept(uri, { 
			success: (data: AatConceptDetails) => { 
				currentItem.value = { ...data }	
			},
			error: (msg: string) => { 
				currentItem.value = { ...emptyItem } 
				loading.value = false
			},					
			complete: (msg: string) => { 
				loading.value = false 
			}
		})	
    }
	
</script>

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
	padding: 	-5px;
    margin: 	0;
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