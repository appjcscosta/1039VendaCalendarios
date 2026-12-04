ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([-936387.629108, 5046203.727428, -929493.678190, 5050580.021886]);
var wms_layers = [];

var format_Zonas_0 = new ol.format.GeoJSON();
var features_Zonas_0 = format_Zonas_0.readFeatures(json_Zonas_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Zonas_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Zonas_0.addFeatures(features_Zonas_0);
var lyr_Zonas_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Zonas_0, 
                style: style_Zonas_0,
                popuplayertitle: 'Zonas',
                interactive: true,
                title: '<img src="styles/legend/Zonas_0.png" /> Zonas'
            });
var format_Rotas_1 = new ol.format.GeoJSON();
var features_Rotas_1 = format_Rotas_1.readFeatures(json_Rotas_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Rotas_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rotas_1.addFeatures(features_Rotas_1);
var lyr_Rotas_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rotas_1, 
                style: style_Rotas_1,
                popuplayertitle: 'Rotas',
                interactive: true,
    title: 'Rotas<br />\
    <img src="styles/legend/Rotas_1_0.png" /> P1<br />\
    <img src="styles/legend/Rotas_1_1.png" /> P10<br />\
    <img src="styles/legend/Rotas_1_2.png" /> P2<br />\
    <img src="styles/legend/Rotas_1_3.png" /> P3<br />\
    <img src="styles/legend/Rotas_1_4.png" /> P4<br />\
    <img src="styles/legend/Rotas_1_5.png" /> P5<br />\
    <img src="styles/legend/Rotas_1_6.png" /> P6<br />\
    <img src="styles/legend/Rotas_1_7.png" /> P7<br />\
    <img src="styles/legend/Rotas_1_8.png" /> P8<br />\
    <img src="styles/legend/Rotas_1_9.png" /> P9<br />\
    <img src="styles/legend/Rotas_1_10.png" /> <br />' });

lyr_Zonas_0.setVisible(true);lyr_Rotas_1.setVisible(true);
var layersList = [lyr_Zonas_0,lyr_Rotas_1];
lyr_Zonas_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'DIST_ID': 'DIST_ID', 'DIST_NAME': 'DIST_NAME', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Rotas_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Toponimia': 'Toponimia', 'Freguesia': 'Freguesia', 'Tipo': 'Tipo', 'ZONA': 'ZONA', 'Shape_Length': 'Shape_Length', });
lyr_Zonas_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'DIST_ID': 'Range', 'DIST_NAME': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_Rotas_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'Toponimia': 'TextEdit', 'Freguesia': 'TextEdit', 'Tipo': 'TextEdit', 'ZONA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_Zonas_0.set('fieldLabels', {'OBJECTID': 'no label', 'DIST_ID': 'no label', 'DIST_NAME': 'no label', 'SHAPE_Length': 'no label', 'SHAPE_Area': 'no label', });
lyr_Rotas_1.set('fieldLabels', {'OBJECTID': 'hidden field', 'Toponimia': 'no label', 'Freguesia': 'no label', 'Tipo': 'no label', 'ZONA': 'no label', 'Shape_Length': 'no label', });
lyr_Rotas_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});