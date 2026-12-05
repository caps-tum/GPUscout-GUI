<!--
Component for the top metric section of an analysis.
Displays what is configured in the analysis configuration or a default metric section.

Author: Tobias Stuckenberger
-->
<template>
    <div v-if="metricSections" class="flex h-full flex-row gap-2">
        <template v-for="(section, index) of metricSections" :key="section">
            <MemoryGraph
                v-if="section.type === METRIC_SECTION_TYPE.GRAPH"
                :title="section.title"
                :hint="section.hint"
                :help-title="section.help_title"
                :help-text="section.help_text"
                :graph="section.graph"
                :analysis-data="analysisData"
                :comparison-analysis-data="comparisonAnalysisData"
                :expanded="expandedSection === index"
                @expand="expandedSection = index"
            />
            <MetricSection
                v-else-if="section.type === METRIC_SECTION_TYPE.LIST"
                :title="section.title"
                :hint="section.hint"
                :help-title="section.help_title"
                :help-text="section.help_text"
                :metrics="section.metrics.map((m) => m.name)"
                :values="section.metrics.map((m) => m.value || ((analysis, metric) => analysis.getMetric(metric)))"
                :secondary-values="section.metrics.map((m) => m.secondary_value || (() => undefined))"
                :analysis-data="analysisData"
                :comparison-analysis-data="comparisonAnalysisData"
                :expanded="expandedSection === index"
                @expand="expandedSection = index"
            />
        </template>
    </div>
    <div v-else class="flex h-full flex-row gap-2">
        <MetricSection
            :title="TEXT.analyses.general.metrics.title"
            :hint="TEXT.analyses.general.metrics.hint"
            :metrics="Object.keys(analysisData.getOwnMetrics())"
            :values="Object.keys(analysisData.getOwnMetrics()).map(() => (analysis, metric) => analysis.getMetric(metric))"
            :analysis-data="analysisData"
            :comparison-analysis-data="comparisonAnalysisData"
            :expanded="true"
        />
    </div>
</template>
<script setup>
import { ANALYSIS, METRIC_SECTION_TYPE } from '../../../../../config/analyses';
import { TEXT } from '../../../../../config/text';
import { useDataStore } from '../../../stores/DataStore';
import { computed, ref, watch } from 'vue';
import MetricSection from '../../ui/sections/MetricSection.vue';
import MemoryGraph from '../../ui/memory_graph/MemoryGraph.vue';

const props = defineProps({
    analysis: String,
    kernel: String
});

const dataStore = useDataStore();

const analysisData = computed(() => dataStore.getGPUscoutResult().getAnalysis(props.analysis, props.kernel));
const comparisonAnalysisData = computed(() =>
    dataStore.getGPUscoutComparisonResult()?.getAnalysis(props.analysis, props.kernel)
);
// Get the vendor of the GPU from the data store
const vendor = computed(() => dataStore.getGPUscoutResult().getVendor());
// Get the metric sections for the analysis from the configuration, specifically for the vendor of the GPU, or the default metric sections if no vendor-specific configuration is available.
const metricSections = computed(() => {
    const definition = ANALYSIS[props.analysis]?.metrics;
    if (Array.isArray(definition)) {
        return definition;
    } else if (definition && definition[vendor.value]) {
        return definition[vendor.value];
    }   
});

const expandedSection = ref(1);

watch(
    () => props.analysis,
    () => {
        expandedSection.value = 1;
    }
);
</script>
