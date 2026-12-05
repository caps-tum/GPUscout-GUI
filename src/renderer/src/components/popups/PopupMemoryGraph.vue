<!--
Component for the popup of the main memory graph.

Author: Tobias Stuckenberger
-->
<template>
    <Popup distance-x="10vw" distance-y="10vh" :type="POPUP.MEMORY_GRAPH" title="Complete Memory graph">
        <div class="space-2 flex w-full flex-col justify-center p-2">
            <div class="w-max self-center">
                <MemoryGraph
                    v-if="analysisData"
                    :analysis-data="analysisData"
                    :comparison-analysis-data="comparisonAnalysisData"
                    :graph="completeGraph"
                    :expanded="true"
                    :no-background="true"
                    :fit-popup="vendor === 'amd'"
                />
            </div>
            <div class="whitespace-pre-line" v-html="HELP_TEXTS.memory_graph"></div>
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
