<!--
Component for the popup of the main memory graph.

Author: Tobias Stuckenberger
-->
<template>
    <!-- fit AMD Complete Memory Graph into Popup Window-->
    <Popup distance-x="10vw" distance-y="10vh" :type="POPUP.MEMORY_GRAPH" title="Complete Memory graph">
        <div class="space-2 flex w-full flex-col justify-center p-2">
            <div :class="vendor === 'amd' ? 'mt-3 w-full min-w-0 overflow-x-auto' : 'w-max self-center'">
                <MemoryGraph
                    v-if="analysisData"
                    class="mx-auto w-max"
                    :analysis-data="analysisData"
                    :comparison-analysis-data="comparisonAnalysisData"
                    :graph="completeGraph"
                    :expanded="true"
                    :no-background="true"
                    :fit-popup="vendor === 'amd'"
                />
            </div>
            <div class="whitespace-pre-line" v-html="completeGraphHelp"></div>
        </div>
    </Popup>
</template>
<script setup>
import { computed } from 'vue';
import { POPUP } from '../../stores/ContextStore';
import Popup from '../ui/Popup.vue';
import MemoryGraph from '../ui/memory_graph/MemoryGraph.vue';
import { useDataStore } from '../../stores/DataStore';
import { MEMORY_GRAPH_DEFINITION } from '../../../../config/memory_graphs';
import { HELP_TEXTS } from '../../../../config/help_texts';

const dataStore = useDataStore();
// Select the complete graph and its explanation for the current GPU vendor.
const currentKernel = computed(() => dataStore.getCurrentKernel);
const vendor = computed(() => {
    if (!currentKernel.value) return undefined;
    return dataStore.getGPUscoutResult()?.getVendor();
});
const completeGraph = computed(() => vendor.value === 'amd' ? MEMORY_GRAPH_DEFINITION.amd_complete : MEMORY_GRAPH_DEFINITION.complete);
const completeGraphHelp = computed(() => vendor.value === 'amd' ? (HELP_TEXTS.amd_memory_graph || '') : HELP_TEXTS.memory_graph);

// Get the analysis data for the current kernel(instead of hardcoding the analysis name) 
const analysisData = computed(() => {
    const result = dataStore.getGPUscoutResult();

    for (const analysisName of Object.keys(result.getAnalyses())) {
        const analysis = result.getAnalysis(analysisName, currentKernel.value);

        if (analysis) {
            return analysis;
        }
    }

    return undefined;
});

const comparisonAnalysisData = computed(() => {
    const result = dataStore.getGPUscoutComparisonResult();

    if (!result) {
        return undefined;
    }

    for (const analysisName of Object.keys(result.getAnalyses())) {
        const analysis = result.getAnalysis(analysisName, currentKernel.value);

        if (analysis) {
            return analysis;
        }
    }

    return undefined;
});
</script>
