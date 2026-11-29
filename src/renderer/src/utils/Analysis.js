/**
 * @module
 * @author Tobias Stuckenberger
 * @description This module defines the structure of an Analysis
 */
import { TEXT } from '../../../config/text';
import { CODE_TYPE } from '../stores/CodeViewerStore';

/**
 * This class defines which information is store inside an analysis
 * @class
 */
export class Analysis {
    /**
     * @param {{metrics: Object[], occurrences: Object[]}} analysisData The data of the analysis
     * @param {Object} metrics All general metrics of the result
     * @param {Object} topologyMetrics The relevant metrics of the GPU topology
     * @param {String} kernel The name of the kernel
     * @param {Function} occurrenceConstructor A function returning a new instance of an occurrence element
     */
    constructor(
        analysisData,
        metrics,
        topologyMetrics,
        kernel,
        occurrenceConstructor = (o) => new Occurrence(o),
        binaryMapping,
        binaryLines,
        vendor
    ) {
        /**
         * The name of the kernel this analysis belongs to
         * @type {String}
         */
        this._kernel = kernel;
        /**
         * A reference to all metrics
         * @type {Object.<String, String>}
         */
        this._metrics = metrics || {};
        /**
         * Metrics only this analysis contains
         * @type {Object.<String, String>}
         */
        this._ownMetrics = {};
        /**
         * A reference to all topoloty metrics
         * @type {Object.<String, String>}
         */
        this._topologyMetrics = topologyMetrics;
        /**
         * All occurrences
         * @type {Occurrence[]}
         */
        this._occurrences = [];
        /**
         * The code type (SASS or PTX)
         * @type {Number}
         */
        this.codeType = CODE_TYPE.NONE;

        // Add analysis specific metrics
        if (analysisData.metrics) {
            // Add valid analysis-specific metrics without converting missing values to zero.
            const addMetric = (name, value) => {
                if (!Number.isFinite(value))
                    return;
                this._metrics[name] = value;
                this._ownMetrics[name] = value;
            };

            for (const [jsonMetricName, metricValue] of Object.entries(analysisData.metrics)) {
                if (metricValue === null) {
                    continue;
                } else if (typeof metricValue === 'object') {
                    // Metric is nested -> Metric name is of form 'category/metric'
                    for (const [deepJsonMetricName, deepMetricValue] of Object.entries(metricValue)) {
                        addMetric(`${jsonMetricName}/${deepJsonMetricName}`, deepMetricValue);
                    }
                } else {
                    addMetric(jsonMetricName, metricValue);
                }
            }
        }

        // Add occurrences
        if (analysisData.occurrences) {
            for (const occurrence of analysisData.occurrences) {
                let binaryLineNumber = occurrence['pc_offset'] || parseInt(occurrence['line_number_raw']);
                if (!binaryMapping[binaryLineNumber]) {
                    alert(
                        'The line mapping information received does not match information from GPUscout. Make sure no errors occurred during GPUscout and the PTX file does not contain multiple definitions for one kernel.'
                    );
                    window.location.reload();
                    return;
                }
                occurrence.sourceFile = binaryMapping[binaryLineNumber][0];
                occurrence.binaryLine = binaryLines.find((l) => l.address === binaryLineNumber);
                const occurrenceData = vendor === 'amd' ? { ...occurrence, vendor } : occurrence;
                this._occurrences.push(occurrenceConstructor(occurrenceData));
            }
        }
    }

    /**
     * @param {String} metric The name of the metric
     * @returns {Number} The value of the metric
     */
    getMetric(metric) {
        return this._metrics[metric] ?? this._ownMetrics[metric] ?? undefined;
    }

    /**
     * @returns {Object.<String, Number>} All metrics of only this analysis
     */
    getOwnMetrics() {
        return this._ownMetrics;
    }

    /**
     * @param {String} metric The name of the metric
     * @returns {Number} The value of the metric
     */
    getTopologyMetric(metric) {
        return this._topologyMetrics[metric] || 0;
    }

    /**
     * @returns {Boolean} If this analysis has any topology metrics
     */
    hasTopologyMetrics() {
        return this._topologyMetrics !== undefined && Object.keys(this._topologyMetrics).length > 0;
    }

    /**
     * @returns {Occurrence[]} All occurrences of this analysis
     */
    getOccurrences() {
        return this._occurrences;
    }

    /**
     * @param {String} codeType The code type the line number belongs to
     * @param {String|Number} lineNumber The line number of the occurrence
     * @param {String} sourceFile a specific source file to filter by
     * @returns {Occurrence} The occurrence at the specified line number
     */
    getOccurrencesAt(codeType, lineNumber, sourceFile = '') {
        if (codeType === CODE_TYPE.SOURCE_CODE) {
            return this._occurrences.filter((o) => o.sourceLineNumber === lineNumber && o.sourceFileName === sourceFile);
        } else {
            return this._occurrences.filter((o) => o.binaryLineNumber === lineNumber);
        }
    }

    /**
     * @returns {String} The name of the kernel this analysis is associated with
     */
    getKernel() {
        return this._kernel;
    }
}

/**
 * The base class for all analasis-specific occurrences
 * @class
 */
export class Occurrence {
    /**
     * @param {Object.<String, String>} occurrenceData The data of this occurrence
     */
    constructor(occurrenceData) {
        /**
         * The relevant source line number
         * @type {Number}
         */
        this.sourceLineNumber = occurrenceData['line_number'];
        /**
         * The relevant binary line number
         * @type {Number|String}
         */
        this.binaryLineNumber = occurrenceData['pc_offset'] || parseInt(occurrenceData['line_number_raw']);
        /**
         * The source file the relevant line number points to
         * @type {String}
         */
        this.sourceFileName = occurrenceData['sourceFile'];
        /**
         * A list of all tokens in the relevant binary line
         * @type {String[]}
         */
        this.binaryLineTokens = occurrenceData['binaryLine']?.tokens || [];
        /**
         * If this occurrence is an optimization (rather than an info)
         * @type {Boolean}
         */
        this.isWarning = occurrenceData['severity'] === 'WARNING';
        /**
         * A reference to all available data
         * @type {Object.<String, String|Number>}
         */
        this.data = occurrenceData;
    }

    /**
     * @returns {String[]|Number[]} The code lines to highlight when this occurrence is selected
     */
    linesToHighlight() {
        return [];
    }

    /**
     * The tokens to highlight on the highlighted code lines
     * Format:
     * Key: The line(s) to highlight these tokens on (for example '5', '<5', '>5') (use numbers for source or ptx code ex. 5 and hex for sass code ex. 0005)
     * Value: A object with the token to highlight as the key and the color of the highlight as the value
     * Example: {'<5': { 'R1': CODE_BINARY_TOKEN_COLORS.REGISTER_1 }} to highlight all occurrences of the string 'R1' in the first 4 lines
     * @returns {Object}
     */
    tokensToHighlight() {
        return {};
    }

    /**
     * @returns {String} The title to display in the code view
     */
    title() {
        return TEXT.code_view.code_info.default_occurrence_title;
    }

    /**
     * @returns {String} The description to display in the code view
     */
    description() {
        let resultString = 'Problem found:';
        for (const [key, value] of Object.entries(this.data)) {
            resultString += `\n- ${key}: ${value}`;
        }
        return resultString;
    }

    /**
     * @returns {String} The recommendations to display in the code view
     */
    recommendations() {
        return '';
    }
}
