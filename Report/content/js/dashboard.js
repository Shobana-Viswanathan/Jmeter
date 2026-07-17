/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 90.0, "KoPercent": 10.0};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.32142857142857145, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [1.0, 500, 1500, "/keen-tracking.min.js-13"], "isController": false}, {"data": [1.0, 500, 1500, "/favicon.ico-14"], "isController": false}, {"data": [0.5, 500, 1500, "/assets/bootstrap-table.js-12"], "isController": false}, {"data": [1.0, 500, 1500, "/assets/bootstrap.min.css-9"], "isController": false}, {"data": [0.0, 500, 1500, "TC_02_Select_Departure_Destination"], "isController": true}, {"data": [0.5, 500, 1500, "TC_03_Choose"], "isController": true}, {"data": [0.0, 500, 1500, "/assets/bootstrap.min.js-11"], "isController": false}, {"data": [0.0, 500, 1500, "TC_01_Launch_Homepage"], "isController": true}, {"data": [0.5, 500, 1500, "/purchase.php-19"], "isController": false}, {"data": [0.0, 500, 1500, "/confirmation.php-21"], "isController": false}, {"data": [0.0, 500, 1500, "/-8"], "isController": false}, {"data": [0.0, 500, 1500, "TC_04_Confrim_purchase"], "isController": true}, {"data": [0.0, 500, 1500, "/reserve.php-18"], "isController": false}, {"data": [0.0, 500, 1500, "/assets/bootstrap-table.css-10"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 10, 1, 10.0, 1721.1999999999998, 347, 8129, 679.0, 7556.300000000002, 8129.0, 8129.0, 0.5802146794313896, 2.8655465803597333, 0.3937413874383522], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["/keen-tracking.min.js-13", 1, 0, 0.0, 414.0, 414, 414, 414.0, 414.0, 414.0, 414.0, 2.4154589371980677, 2.745697463768116, 1.4176668176328504], "isController": false}, {"data": ["/favicon.ico-14", 1, 0, 0.0, 347.0, 347, 347, 347.0, 347.0, 347.0, 347.0, 2.881844380403458, 0.8161473342939481, 1.6773234870317004], "isController": false}, {"data": ["/assets/bootstrap-table.js-12", 1, 0, 0.0, 818.0, 818, 818, 818.0, 818.0, 818.0, 818.0, 1.2224938875305624, 10.56549893031785, 0.6566129278728606], "isController": false}, {"data": ["/assets/bootstrap.min.css-9", 1, 0, 0.0, 430.0, 430, 430, 430.0, 430.0, 430.0, 430.0, 2.3255813953488373, 50.090843023255815, 1.2786155523255813], "isController": false}, {"data": ["TC_02_Select_Departure_Destination", 1, 0, 0.0, 2402.0, 2402, 2402, 2402.0, 2402.0, 2402.0, 2402.0, 0.41631973355537055, 0.9814412468776019, 0.3581813332639467], "isController": true}, {"data": ["TC_03_Choose", 1, 0, 0.0, 540.0, 540, 540, 540.0, 540.0, 540.0, 540.0, 1.8518518518518519, 4.788773148148148, 1.6981336805555554], "isController": true}, {"data": ["/assets/bootstrap.min.js-11", 1, 0, 0.0, 8129.0, 8129, 8129, 8129.0, 8129.0, 8129.0, 8129.0, 0.12301636117603641, 0.9954234069381228, 0.06583297453561324], "isController": false}, {"data": ["TC_01_Launch_Homepage", 1, 1, 100.0, 12551.0, 12551, 12551, 12551.0, 12551.0, 12551.0, 12551.0, 0.07967492630069317, 3.357084345868855, 0.318155052386264], "isController": true}, {"data": ["/purchase.php-19", 1, 0, 0.0, 540.0, 540, 540, 540.0, 540.0, 540.0, 540.0, 1.8518518518518519, 4.788773148148148, 1.6981336805555554], "isController": false}, {"data": ["/confirmation.php-21", 1, 0, 0.0, 1719.0, 1719, 1719, 1719.0, 1719.0, 1719.0, 1719.0, 0.5817335660267597, 1.3435545738801629, 0.5908231529959278], "isController": false}, {"data": ["/-8", 1, 0, 0.0, 2009.0, 2009, 2009, 2009.0, 2009.0, 2009.0, 2009.0, 0.49776007964161273, 1.1121826779492285, 0.3237384892981583], "isController": false}, {"data": ["TC_04_Confrim_purchase", 1, 0, 0.0, 1719.0, 1719, 1719, 1719.0, 1719.0, 1719.0, 1719.0, 0.5817335660267597, 1.3435545738801629, 0.5908231529959278], "isController": true}, {"data": ["/reserve.php-18", 1, 0, 0.0, 2402.0, 2402, 2402, 2402.0, 2402.0, 2402.0, 2402.0, 0.41631973355537055, 0.9814412468776019, 0.3581813332639467], "isController": false}, {"data": ["/assets/bootstrap-table.css-10", 1, 1, 100.0, 404.0, 404, 404, 404.0, 404.0, 404.0, 404.0, 2.4752475247524752, 0.5124535891089108, 1.3657371596534653], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["429/Too Many Requests", 1, 100.0, 10.0], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 10, 1, "429/Too Many Requests", 1, "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["/assets/bootstrap-table.css-10", 1, 1, "429/Too Many Requests", 1, "", "", "", "", "", "", "", ""], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
