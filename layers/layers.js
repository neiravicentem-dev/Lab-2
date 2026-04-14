var wms_layers = [];


        var lyr_ESRITopo_0 = new ol.layer.Tile({
            'title': 'ESRI Topo',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Reproyectadacomunas_1 = new ol.format.GeoJSON();
var features_Reproyectadacomunas_1 = format_Reproyectadacomunas_1.readFeatures(json_Reproyectadacomunas_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Reproyectadacomunas_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Reproyectadacomunas_1.addFeatures(features_Reproyectadacomunas_1);
var lyr_Reproyectadacomunas_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Reproyectadacomunas_1, 
                style: style_Reproyectadacomunas_1,
                popuplayertitle: 'Reproyectada comunas',
                interactive: false,
    title: 'Reproyectada comunas<br />\
    <img src="styles/legend/Reproyectadacomunas_1_0.png" /> <br />' });
var format_Indicadores_barrios_AMC_2 = new ol.format.GeoJSON();
var features_Indicadores_barrios_AMC_2 = format_Indicadores_barrios_AMC_2.readFeatures(json_Indicadores_barrios_AMC_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Indicadores_barrios_AMC_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Indicadores_barrios_AMC_2.addFeatures(features_Indicadores_barrios_AMC_2);
var lyr_Indicadores_barrios_AMC_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Indicadores_barrios_AMC_2, 
                style: style_Indicadores_barrios_AMC_2,
                popuplayertitle: 'Indicadores_barrios_AMC',
                interactive: false,
    title: 'Indicadores_barrios_AMC<br />\
    <img src="styles/legend/Indicadores_barrios_AMC_2_0.png" /> <br />' });
var format_ConstruccionesoTuristicoPoligono_3 = new ol.format.GeoJSON();
var features_ConstruccionesoTuristicoPoligono_3 = format_ConstruccionesoTuristicoPoligono_3.readFeatures(json_ConstruccionesoTuristicoPoligono_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ConstruccionesoTuristicoPoligono_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ConstruccionesoTuristicoPoligono_3.addFeatures(features_ConstruccionesoTuristicoPoligono_3);
var lyr_ConstruccionesoTuristicoPoligono_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ConstruccionesoTuristicoPoligono_3, 
                style: style_ConstruccionesoTuristicoPoligono_3,
                popuplayertitle: 'Construcciones o Turistico Poligono',
                interactive: true,
    title: 'Construcciones o Turistico Poligono<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPoligono_3_0.png" /> Cancha Nonguen<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPoligono_3_1.png" /> Estadio Ester Roa<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPoligono_3_2.png" /> Giorgio Market<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPoligono_3_3.png" /> Hogar de niños Arullo Concepcion<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPoligono_3_4.png" /> Hotel Militar Chacabuco<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPoligono_3_5.png" /> Lagunas Tres pascualas<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPoligono_3_6.png" /> Plaza Andalien<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPoligono_3_7.png" /> Plaza Costanera Estero Nonguen<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPoligono_3_8.png" /> Plaza Hierba Buenas Los Lirios<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPoligono_3_9.png" /> Plazoleta Collao<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPoligono_3_10.png" /> The almondale School Valle<br />' });
var format_Centroidespoligonos_4 = new ol.format.GeoJSON();
var features_Centroidespoligonos_4 = format_Centroidespoligonos_4.readFeatures(json_Centroidespoligonos_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Centroidespoligonos_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Centroidespoligonos_4.addFeatures(features_Centroidespoligonos_4);
var lyr_Centroidespoligonos_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Centroidespoligonos_4, 
                style: style_Centroidespoligonos_4,
                popuplayertitle: 'Centroides poligonos',
                interactive: false,
    title: 'Centroides poligonos<br />\
    <img src="styles/legend/Centroidespoligonos_4_0.png" /> Cancha Nonguen<br />\
    <img src="styles/legend/Centroidespoligonos_4_1.png" /> Estadio Ester Roa<br />\
    <img src="styles/legend/Centroidespoligonos_4_2.png" /> Giorgio Market<br />\
    <img src="styles/legend/Centroidespoligonos_4_3.png" /> Hogar de niños Arullo Concepcion<br />\
    <img src="styles/legend/Centroidespoligonos_4_4.png" /> Hotel Militar Chacabuco<br />\
    <img src="styles/legend/Centroidespoligonos_4_5.png" /> Lagunas Tres pascualas<br />\
    <img src="styles/legend/Centroidespoligonos_4_6.png" /> Plaza Andalien<br />\
    <img src="styles/legend/Centroidespoligonos_4_7.png" /> Plaza Costanera Estero Nonguen<br />\
    <img src="styles/legend/Centroidespoligonos_4_8.png" /> Plaza Hierba Buenas Los Lirios<br />\
    <img src="styles/legend/Centroidespoligonos_4_9.png" /> Plazoleta Collao<br />\
    <img src="styles/legend/Centroidespoligonos_4_10.png" /> The almondale School Valle<br />' });
var format_ConstruccionesoTuristicoPuntos_5 = new ol.format.GeoJSON();
var features_ConstruccionesoTuristicoPuntos_5 = format_ConstruccionesoTuristicoPuntos_5.readFeatures(json_ConstruccionesoTuristicoPuntos_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ConstruccionesoTuristicoPuntos_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ConstruccionesoTuristicoPuntos_5.addFeatures(features_ConstruccionesoTuristicoPuntos_5);
var lyr_ConstruccionesoTuristicoPuntos_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ConstruccionesoTuristicoPuntos_5, 
                style: style_ConstruccionesoTuristicoPuntos_5,
                popuplayertitle: 'Construcciones o Turistico Puntos',
                interactive: true,
    title: 'Construcciones o Turistico Puntos<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPuntos_5_0.png" /> Cancha de futbol Huracán<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPuntos_5_1.png" /> Cancha Huascar<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPuntos_5_2.png" /> Catedral de la santisima Concepcion<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPuntos_5_3.png" /> Cerro Amarillo<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPuntos_5_4.png" /> Cerro La polvora<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPuntos_5_5.png" /> Cesfam<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPuntos_5_6.png" /> Colegio Juan gregorio de las Heras<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPuntos_5_7.png" /> Comercial JB SPA Alimentos para mascotas<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPuntos_5_8.png" /> MK materiales de construccion<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPuntos_5_9.png" /> Plaza Condell<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPuntos_5_10.png" /> Plaza Cruz<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPuntos_5_11.png" /> Plaza Peru<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPuntos_5_12.png" /> Plaza Poblacion Los Lagos<br />\
    <img src="styles/legend/ConstruccionesoTuristicoPuntos_5_13.png" /> Servicio Registro Civil<br />' });

lyr_ESRITopo_0.setVisible(true);lyr_Reproyectadacomunas_1.setVisible(true);lyr_Indicadores_barrios_AMC_2.setVisible(true);lyr_ConstruccionesoTuristicoPoligono_3.setVisible(true);lyr_Centroidespoligonos_4.setVisible(true);lyr_ConstruccionesoTuristicoPuntos_5.setVisible(true);
var layersList = [lyr_ESRITopo_0,lyr_Reproyectadacomunas_1,lyr_Indicadores_barrios_AMC_2,lyr_ConstruccionesoTuristicoPoligono_3,lyr_Centroidespoligonos_4,lyr_ConstruccionesoTuristicoPuntos_5];
lyr_Reproyectadacomunas_1.set('fieldAliases', {'CUT_REG': 'CUT_REG', 'CUT_PROV': 'CUT_PROV', 'CUT_COM': 'CUT_COM', 'REGION': 'REGION', 'PROVINCIA': 'PROVINCIA', 'COMUNA': 'COMUNA', 'SUPERFICIE': 'SUPERFICIE', });
lyr_Indicadores_barrios_AMC_2.set('fieldAliases', {'Id': 'Id', 'Nombre': 'Nombre', 'Area': 'Area', 'hab_m2': 'hab_m2', 'Sum_Poblac': 'Sum_Poblac', 'av_hab': 'av_hab', 'Long_tLic': 'Long_tLic', 'Long_tNLic': 'Long_tNLic', 'Suma_Trans': 'Suma_Trans', 'porc_cober': 'porc_cober', 'Distance': 'Distance', 'LongcicloK': 'LongcicloK', 'Long_rvial': 'Long_rvial', });
lyr_ConstruccionesoTuristicoPoligono_3.set('fieldAliases', {'id': 'id', 'Nombre': 'Nombre', 'X': 'X', 'Y': 'Y', 'Area': 'Area', 'Perimetro': 'Perimetro', });
lyr_Centroidespoligonos_4.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Nombre': 'Nombre', 'X': 'X', 'Y': 'Y', 'Area': 'Area', 'Perimetro': 'Perimetro', });
lyr_ConstruccionesoTuristicoPuntos_5.set('fieldAliases', {'id': 'id', 'Nombre': 'Nombre', 'X': 'X', 'Y': 'Y', 'Video': 'Video', 'Barrio': 'Barrio', });
lyr_Reproyectadacomunas_1.set('fieldImages', {'CUT_REG': 'TextEdit', 'CUT_PROV': 'TextEdit', 'CUT_COM': 'TextEdit', 'REGION': 'TextEdit', 'PROVINCIA': 'TextEdit', 'COMUNA': 'TextEdit', 'SUPERFICIE': 'TextEdit', });
lyr_Indicadores_barrios_AMC_2.set('fieldImages', {'Id': 'Range', 'Nombre': 'TextEdit', 'Area': 'TextEdit', 'hab_m2': 'TextEdit', 'Sum_Poblac': 'Range', 'av_hab': 'TextEdit', 'Long_tLic': 'TextEdit', 'Long_tNLic': 'TextEdit', 'Suma_Trans': 'TextEdit', 'porc_cober': 'TextEdit', 'Distance': 'TextEdit', 'LongcicloK': 'TextEdit', 'Long_rvial': 'TextEdit', });
lyr_ConstruccionesoTuristicoPoligono_3.set('fieldImages', {'id': 'TextEdit', 'Nombre': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'Area': 'TextEdit', 'Perimetro': 'TextEdit', });
lyr_Centroidespoligonos_4.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Nombre': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'Area': 'TextEdit', 'Perimetro': 'TextEdit', });
lyr_ConstruccionesoTuristicoPuntos_5.set('fieldImages', {'id': 'TextEdit', 'Nombre': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'Video': 'TextEdit', 'Barrio': 'TextEdit', });
lyr_Reproyectadacomunas_1.set('fieldLabels', {'CUT_REG': 'inline label - always visible', 'CUT_PROV': 'inline label - always visible', 'CUT_COM': 'inline label - always visible', 'REGION': 'inline label - always visible', 'PROVINCIA': 'inline label - always visible', 'COMUNA': 'inline label - always visible', 'SUPERFICIE': 'inline label - always visible', });
lyr_Indicadores_barrios_AMC_2.set('fieldLabels', {'Id': 'no label', 'Nombre': 'inline label - always visible', 'Area': 'no label', 'hab_m2': 'no label', 'Sum_Poblac': 'no label', 'av_hab': 'no label', 'Long_tLic': 'no label', 'Long_tNLic': 'no label', 'Suma_Trans': 'no label', 'porc_cober': 'no label', 'Distance': 'no label', 'LongcicloK': 'no label', 'Long_rvial': 'no label', });
lyr_ConstruccionesoTuristicoPoligono_3.set('fieldLabels', {'id': 'inline label - visible with data', 'Nombre': 'inline label - visible with data', 'X': 'inline label - always visible', 'Y': 'inline label - always visible', 'Area': 'inline label - always visible', 'Perimetro': 'inline label - always visible', });
lyr_Centroidespoligonos_4.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Nombre': 'no label', 'X': 'no label', 'Y': 'no label', 'Area': 'no label', 'Perimetro': 'no label', });
lyr_ConstruccionesoTuristicoPuntos_5.set('fieldLabels', {'id': 'inline label - always visible', 'Nombre': 'inline label - always visible', 'X': 'inline label - always visible', 'Y': 'inline label - always visible', 'Video': 'inline label - always visible', 'Barrio': 'inline label - always visible', });
lyr_ConstruccionesoTuristicoPuntos_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});