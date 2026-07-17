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

    var data = {"OkPercent": 100.0, "KoPercent": 0.0};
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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.9090909090909091, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.0, 500, 1500, "TC_01_Launch"], "isController": true}, {"data": [1.0, 500, 1500, "/demo/catalog/view/javascript/jquery/swiper/css/opencart.css-25"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/catalog/view/javascript/common.js-29"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/catalog/view/javascript/bootstrap/css/bootstrap.min.css-21"], "isController": false}, {"data": [0.0, 500, 1500, "TC_02_LoginPage"], "isController": true}, {"data": [1.0, 500, 1500, "/demo/image/cache/catalog/demo/manufacturer/cocacola-130x100.png-39"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/index.php-55"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/catalog/view/javascript/font-awesome/fonts/fontawesome-webfont.woff2-52"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/image/cache/catalog/demo/manufacturer/sony-130x100.png-38"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/image/cache/catalog/demo/manufacturer/starbucks-130x100.png-45"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/index.php?route=account/login-64-1"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/index.php-65-0"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/index.php?route=account/login-64-2"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/index.php-65-1"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/image/cache/catalog/demo/manufacturer/canon-130x100.png-41"], "isController": false}, {"data": [0.5, 500, 1500, "/demo/index.php?route=account/login-64-0"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/image/cache/catalog/demo/manufacturer/burgerking-130x100.png-40"], "isController": false}, {"data": [0.5, 500, 1500, "/demo/-20"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/image/cache/catalog/demo/manufacturer/harley-130x100.png-42"], "isController": false}, {"data": [0.5, 500, 1500, "/css-56"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/image/cache/catalog/demo/banners/MacBookAir-1140x380.jpg-31"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/catalog/view/javascript/jquery/datetimepicker/bootstrap-datetimepicker.min.css-72"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/index.php-65"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/index.php-67"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/image/catalog/cart.png-54"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/catalog/view/javascript/jquery/magnific/magnific-popup.css-73"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/image/cache/catalog/demo/imac_3-74x74.jpg-78"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/image/cache/catalog/demo/manufacturer/nintendo-130x100.png-46"], "isController": false}, {"data": [0.0, 500, 1500, "/demo/index.php?route=account/login-64"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/image/cache/catalog/demo/imac_1-228x228.jpg-69"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/image/cache/catalog/demo/banners/iPhone6-1140x380.jpg-30"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/image/cache/catalog/demo/canon_eos_5d_1-200x200.jpg-35"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/image/cache/catalog/demo/compaq_presario-182x182.jpg-68"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/catalog/view/javascript/font-awesome/css/font-awesome.min.css-23"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/image/cache/catalog/demo/imac_2-74x74.jpg-79"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/catalog/view/theme/default/stylesheet/stylesheet.css-22"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/image/cache/catalog/demo/manufacturer/dell-130x100.png-43"], "isController": false}, {"data": [1.0, 500, 1500, "/s/opensans/v44/memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTS-muw.woff2-63"], "isController": false}, {"data": [1.0, 500, 1500, "TC_03_Dashboard"], "isController": true}, {"data": [1.0, 500, 1500, "/demo/catalog/view/javascript/jquery/jquery-2.1.1.min.js-26"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/catalog/view/javascript/jquery/datetimepicker/bootstrap-datetimepicker.min.js-77"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/catalog/view/javascript/jquery/swiper/css/swiper.min.css-24"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/index.php-71"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/catalog/view/javascript/bootstrap/js/bootstrap.min.js-27"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/image/cache/catalog/demo/manufacturer/redbull-130x100.png-37"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/image/cache/catalog/demo/manufacturer/disney-130x100.png-44"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/image/cache/catalog/demo/macbook_1-200x200.jpg-32"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/catalog/view/javascript/jquery/magnific/jquery.magnific-popup.min.js-74"], "isController": false}, {"data": [0.5, 500, 1500, "TC_04_ProductPage"], "isController": true}, {"data": [1.0, 500, 1500, "/demo/catalog/view/javascript/jquery/datetimepicker/moment/moment.min.js-75"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/image/cache/catalog/demo/manufacturer/nfl-130x100.png-36"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/image/cache/catalog/demo/apple_cinema_30-200x200.jpg-34"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/image/cache/catalog/demo/iphone_1-200x200.jpg-33"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/catalog/view/javascript/jquery/datetimepicker/moment/moment-with-locales.min.js-76"], "isController": false}, {"data": [1.0, 500, 1500, "/demo/catalog/view/javascript/jquery/swiper/js/swiper.jquery.js-28"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 51, 0, 0.0, 216.62745098039218, 89, 1504, 114.0, 391.60000000000025, 1179.0, 1504.0, 5.461554936817306, 76.38772689548084, 4.0815250856714504], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["TC_01_Launch", 1, 0, 0.0, 4745.0, 4745, 4745, 4745.0, 4745.0, 4745.0, 4745.0, 0.2107481559536354, 107.10719342729189, 4.13387447312961], "isController": true}, {"data": ["/demo/catalog/view/javascript/jquery/swiper/css/opencart.css-25", 1, 0, 0.0, 182.0, 182, 182, 182.0, 182.0, 182.0, 182.0, 5.4945054945054945, 5.4945054945054945, 3.423334478021978], "isController": false}, {"data": ["/demo/catalog/view/javascript/common.js-29", 1, 0, 0.0, 108.0, 108, 108, 108.0, 108.0, 108.0, 108.0, 9.25925925925926, 33.16695601851852, 5.452473958333333], "isController": false}, {"data": ["/demo/catalog/view/javascript/bootstrap/css/bootstrap.min.css-21", 1, 0, 0.0, 176.0, 176, 176, 176.0, 176.0, 176.0, 176.0, 5.681818181818182, 131.14235617897728, 3.545587713068182], "isController": false}, {"data": ["TC_02_LoginPage", 1, 0, 0.0, 2740.0, 2740, 2740, 2740.0, 2740.0, 2740.0, 2740.0, 0.36496350364963503, 21.769146327554743, 2.1612682481751824], "isController": true}, {"data": ["/demo/image/cache/catalog/demo/manufacturer/cocacola-130x100.png-39", 1, 0, 0.0, 100.0, 100, 100, 100.0, 100.0, 100.0, 100.0, 10.0, 106.89453125, 6.71875], "isController": false}, {"data": ["/demo/index.php-55", 1, 0, 0.0, 169.0, 169, 169, 169.0, 169.0, 169.0, 169.0, 5.9171597633136095, 21.339913091715975, 4.351192677514793], "isController": false}, {"data": ["/demo/catalog/view/javascript/font-awesome/fonts/fontawesome-webfont.woff2-52", 1, 0, 0.0, 114.0, 114, 114, 114.0, 114.0, 114.0, 114.0, 8.771929824561402, 663.4542900219298, 6.039268092105263], "isController": false}, {"data": ["/demo/image/cache/catalog/demo/manufacturer/sony-130x100.png-38", 1, 0, 0.0, 95.0, 95, 95, 95.0, 95.0, 95.0, 95.0, 10.526315789473683, 31.496710526315788, 7.03125], "isController": false}, {"data": ["/demo/image/cache/catalog/demo/manufacturer/starbucks-130x100.png-45", 1, 0, 0.0, 133.0, 133, 133, 133.0, 133.0, 133.0, 133.0, 7.518796992481203, 120.35214990601503, 5.059034304511278], "isController": false}, {"data": ["/demo/index.php?route=account/login-64-1", 1, 0, 0.0, 159.0, 159, 159, 159.0, 159.0, 159.0, 159.0, 6.289308176100629, 3.2122150157232703, 5.18376572327044], "isController": false}, {"data": ["/demo/index.php-65-0", 1, 0, 0.0, 135.0, 135, 135, 135.0, 135.0, 135.0, 135.0, 7.407407407407407, 3.783275462962963, 5.859375], "isController": false}, {"data": ["/demo/index.php?route=account/login-64-2", 1, 0, 0.0, 169.0, 169, 169, 169.0, 169.0, 169.0, 169.0, 5.9171597633136095, 21.339913091715975, 4.865477071005917], "isController": false}, {"data": ["/demo/index.php-65-1", 1, 0, 0.0, 149.0, 149, 149, 149.0, 149.0, 149.0, 149.0, 6.7114093959731544, 24.20433095637584, 5.282613255033557], "isController": false}, {"data": ["/demo/image/cache/catalog/demo/manufacturer/canon-130x100.png-41", 1, 0, 0.0, 98.0, 98, 98, 98.0, 98.0, 98.0, 98.0, 10.204081632653061, 40.99569515306122, 6.825972576530612], "isController": false}, {"data": ["/demo/index.php?route=account/login-64-0", 1, 0, 0.0, 1173.0, 1173, 1173, 1173.0, 1173.0, 1173.0, 1173.0, 0.8525149190110827, 0.43708040281329924, 0.9823902387041773], "isController": false}, {"data": ["/demo/image/cache/catalog/demo/manufacturer/burgerking-130x100.png-40", 1, 0, 0.0, 225.0, 225, 225, 225.0, 225.0, 225.0, 225.0, 4.444444444444445, 69.57465277777777, 2.9947916666666665], "isController": false}, {"data": ["/demo/-20", 1, 0, 0.0, 1188.0, 1188, 1188, 1188.0, 1188.0, 1188.0, 1188.0, 0.8417508417508417, 3.648134995791246, 0.579525726010101], "isController": false}, {"data": ["/demo/image/cache/catalog/demo/manufacturer/harley-130x100.png-42", 1, 0, 0.0, 106.0, 106, 106, 106.0, 106.0, 106.0, 106.0, 9.433962264150942, 124.78810436320755, 6.320017688679245], "isController": false}, {"data": ["/css-56", 1, 0, 0.0, 602.0, 602, 602, 602.0, 602.0, 602.0, 602.0, 1.6611295681063123, 4.842257578903655, 1.2815355066445182], "isController": false}, {"data": ["/demo/image/cache/catalog/demo/banners/MacBookAir-1140x380.jpg-31", 1, 0, 0.0, 205.0, 205, 205, 205.0, 205.0, 205.0, 205.0, 4.878048780487805, 660.375381097561, 3.267911585365854], "isController": false}, {"data": ["/demo/catalog/view/javascript/jquery/datetimepicker/bootstrap-datetimepicker.min.css-72", 1, 0, 0.0, 138.0, 138, 138, 138.0, 138.0, 138.0, 138.0, 7.246376811594203, 10.409590126811594, 4.847429800724638], "isController": false}, {"data": ["/demo/index.php-65", 1, 0, 0.0, 284.0, 284, 284, 284.0, 284.0, 284.0, 284.0, 3.5211267605633805, 14.497139084507044, 5.556778169014085], "isController": false}, {"data": ["/demo/index.php-67", 1, 0, 0.0, 264.0, 264, 264, 264.0, 264.0, 264.0, 264.0, 3.787878787878788, 16.357421875, 2.951882102272727], "isController": false}, {"data": ["/demo/image/catalog/cart.png-54", 1, 0, 0.0, 93.0, 93, 93, 93.0, 93.0, 93.0, 93.0, 10.752688172043012, 7.276965725806452, 6.499915994623656], "isController": false}, {"data": ["/demo/catalog/view/javascript/jquery/magnific/magnific-popup.css-73", 1, 0, 0.0, 93.0, 93, 93, 93.0, 93.0, 93.0, 93.0, 10.752688172043012, 25.747647849462364, 6.982946908602151], "isController": false}, {"data": ["/demo/image/cache/catalog/demo/imac_3-74x74.jpg-78", 1, 0, 0.0, 91.0, 91, 91, 91.0, 91.0, 91.0, 91.0, 10.989010989010989, 16.408396291208792, 7.4476304945054945], "isController": false}, {"data": ["/demo/image/cache/catalog/demo/manufacturer/nintendo-130x100.png-46", 1, 0, 0.0, 92.0, 92, 92, 92.0, 92.0, 92.0, 92.0, 10.869565217391305, 50.02759850543478, 7.302989130434783], "isController": false}, {"data": ["/demo/index.php?route=account/login-64", 1, 0, 0.0, 1504.0, 1504, 1504, 1504.0, 1504.0, 1504.0, 1504.0, 0.6648936170212766, 3.078379529587766, 1.8609229554521276], "isController": false}, {"data": ["/demo/image/cache/catalog/demo/imac_1-228x228.jpg-69", 1, 0, 0.0, 98.0, 98, 98, 98.0, 98.0, 98.0, 98.0, 10.204081632653061, 76.4907525510204, 6.806042729591836], "isController": false}, {"data": ["/demo/image/cache/catalog/demo/banners/iPhone6-1140x380.jpg-30", 1, 0, 0.0, 139.0, 139, 139, 139.0, 139.0, 139.0, 139.0, 7.194244604316547, 246.8876461330935, 4.798504946043165], "isController": false}, {"data": ["/demo/image/cache/catalog/demo/canon_eos_5d_1-200x200.jpg-35", 1, 0, 0.0, 102.0, 102, 102, 102.0, 102.0, 102.0, 102.0, 9.803921568627452, 100.90188419117648, 6.51999080882353], "isController": false}, {"data": ["/demo/image/cache/catalog/demo/compaq_presario-182x182.jpg-68", 1, 0, 0.0, 97.0, 97, 97, 97.0, 97.0, 97.0, 97.0, 10.309278350515465, 64.79542525773196, 6.966817010309279], "isController": false}, {"data": ["/demo/catalog/view/javascript/font-awesome/css/font-awesome.min.css-23", 1, 0, 0.0, 138.0, 138, 138, 138.0, 138.0, 138.0, 138.0, 7.246376811594203, 57.31997282608695, 4.564368206521738], "isController": false}, {"data": ["/demo/image/cache/catalog/demo/imac_2-74x74.jpg-79", 1, 0, 0.0, 99.0, 99, 99, 99.0, 99.0, 99.0, 99.0, 10.101010101010102, 18.091066919191917, 6.845801767676767], "isController": false}, {"data": ["/demo/catalog/view/theme/default/stylesheet/stylesheet.css-22", 1, 0, 0.0, 108.0, 108, 108, 108.0, 108.0, 108.0, 108.0, 9.25925925925926, 38.474754050925924, 5.750868055555555], "isController": false}, {"data": ["/demo/image/cache/catalog/demo/manufacturer/dell-130x100.png-43", 1, 0, 0.0, 102.0, 102, 102, 102.0, 102.0, 102.0, 102.0, 9.803921568627452, 47.56433823529412, 6.548713235294118], "isController": false}, {"data": ["/s/opensans/v44/memvYaGs126MiZpBA-UvWbX2vVnXBbObj2OVTS-muw.woff2-63", 1, 0, 0.0, 350.0, 350, 350, 350.0, 350.0, 350.0, 350.0, 2.857142857142857, 137.10100446428572, 2.209821428571429], "isController": false}, {"data": ["TC_03_Dashboard", 1, 0, 0.0, 459.0, 459, 459, 459.0, 459.0, 459.0, 459.0, 2.1786492374727673, 39.43270016339869, 4.623246868191721], "isController": true}, {"data": ["/demo/catalog/view/javascript/jquery/jquery-2.1.1.min.js-26", 1, 0, 0.0, 103.0, 103, 103, 103.0, 103.0, 103.0, 103.0, 9.70873786407767, 310.4046571601942, 5.878337378640777], "isController": false}, {"data": ["/demo/catalog/view/javascript/jquery/datetimepicker/bootstrap-datetimepicker.min.js-77", 1, 0, 0.0, 105.0, 105, 105, 105.0, 105.0, 105.0, 105.0, 9.523809523809526, 68.48958333333334, 6.231398809523809], "isController": false}, {"data": ["/demo/catalog/view/javascript/jquery/swiper/css/swiper.min.css-24", 1, 0, 0.0, 109.0, 109, 109, 109.0, 109.0, 109.0, 109.0, 9.174311926605505, 31.51877866972477, 5.73394495412844], "isController": false}, {"data": ["/demo/index.php-71", 1, 0, 0.0, 184.0, 184, 184, 184.0, 184.0, 184.0, 184.0, 5.434782608695652, 33.65425441576087, 4.3679942255434785], "isController": false}, {"data": ["/demo/catalog/view/javascript/bootstrap/js/bootstrap.min.js-27", 1, 0, 0.0, 140.0, 140, 140, 140.0, 140.0, 140.0, 140.0, 7.142857142857142, 79.12248883928571, 4.345703125], "isController": false}, {"data": ["/demo/image/cache/catalog/demo/manufacturer/redbull-130x100.png-37", 1, 0, 0.0, 89.0, 89, 89, 89.0, 89.0, 89.0, 89.0, 11.235955056179774, 70.1588834269663, 7.538184691011236], "isController": false}, {"data": ["/demo/image/cache/catalog/demo/manufacturer/disney-130x100.png-44", 1, 0, 0.0, 92.0, 92, 92, 92.0, 92.0, 92.0, 92.0, 10.869565217391305, 45.36769701086956, 7.281759510869565], "isController": false}, {"data": ["/demo/image/cache/catalog/demo/macbook_1-200x200.jpg-32", 1, 0, 0.0, 101.0, 101, 101, 101.0, 101.0, 101.0, 101.0, 9.900990099009901, 66.57062190594058, 6.5362004950495045], "isController": false}, {"data": ["/demo/catalog/view/javascript/jquery/magnific/jquery.magnific-popup.min.js-74", 1, 0, 0.0, 105.0, 105, 105, 105.0, 105.0, 105.0, 105.0, 9.523809523809526, 79.06436011904762, 6.1476934523809526], "isController": false}, {"data": ["TC_04_ProductPage", 1, 0, 0.0, 1319.0, 1319, 1319, 1319.0, 1319.0, 1319.0, 1319.0, 0.7581501137225171, 89.90964390636846, 4.607390778999242], "isController": true}, {"data": ["/demo/catalog/view/javascript/jquery/datetimepicker/moment/moment.min.js-75", 1, 0, 0.0, 102.0, 102, 102, 102.0, 102.0, 102.0, 102.0, 9.803921568627452, 180.56832107843138, 6.309359681372549], "isController": false}, {"data": ["/demo/image/cache/catalog/demo/manufacturer/nfl-130x100.png-36", 1, 0, 0.0, 100.0, 100, 100, 100.0, 100.0, 100.0, 100.0, 10.0, 95.185546875, 6.669921875], "isController": false}, {"data": ["/demo/image/cache/catalog/demo/apple_cinema_30-200x200.jpg-34", 1, 0, 0.0, 93.0, 93, 93, 93.0, 93.0, 93.0, 93.0, 10.752688172043012, 94.61105510752688, 7.161458333333333], "isController": false}, {"data": ["/demo/image/cache/catalog/demo/iphone_1-200x200.jpg-33", 1, 0, 0.0, 127.0, 127, 127, 127.0, 127.0, 127.0, 127.0, 7.874015748031496, 78.65557332677166, 5.1903912401574805], "isController": false}, {"data": ["/demo/catalog/view/javascript/jquery/datetimepicker/moment/moment-with-locales.min.js-76", 1, 0, 0.0, 402.0, 402, 402, 402.0, 402.0, 402.0, 402.0, 2.487562189054726, 177.54246346393035, 1.632462686567164], "isController": false}, {"data": ["/demo/catalog/view/javascript/jquery/swiper/js/swiper.jquery.js-28", 1, 0, 0.0, 118.0, 118, 118, 118.0, 118.0, 118.0, 118.0, 8.474576271186441, 341.3830773305085, 5.189022775423729], "isController": false}]}, function(index, item){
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
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": []}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 51, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
