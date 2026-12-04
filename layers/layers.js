ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([-935679.699122, 5046141.944447, -929583.778370, 5050518.238906]);
var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_Zonas_1 = new ol.format.GeoJSON();
var features_Zonas_1 = format_Zonas_1.readFeatures(json_Zonas_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Zonas_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Zonas_1.addFeatures(features_Zonas_1);
var lyr_Zonas_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Zonas_1, 
                style: style_Zonas_1,
                popuplayertitle: 'Zonas',
                interactive: true,
                title: '<img src="styles/legend/Zonas_1.png" /> Zonas'
            });
var format_Rotas_2 = new ol.format.GeoJSON();
var features_Rotas_2 = format_Rotas_2.readFeatures(json_Rotas_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Rotas_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rotas_2.addFeatures(features_Rotas_2);
var lyr_Rotas_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rotas_2, 
                style: style_Rotas_2,
                popuplayertitle: 'Rotas',
                interactive: true,
    title: 'Rotas<br />\
    <img src="styles/legend/Rotas_2_0.png" /> P1<br />\
    <img src="styles/legend/Rotas_2_1.png" /> P10<br />\
    <img src="styles/legend/Rotas_2_2.png" /> P2<br />\
    <img src="styles/legend/Rotas_2_3.png" /> P3<br />\
    <img src="styles/legend/Rotas_2_4.png" /> P4<br />\
    <img src="styles/legend/Rotas_2_5.png" /> P5<br />\
    <img src="styles/legend/Rotas_2_6.png" /> P6<br />\
    <img src="styles/legend/Rotas_2_7.png" /> P7<br />\
    <img src="styles/legend/Rotas_2_8.png" /> P8<br />\
    <img src="styles/legend/Rotas_2_9.png" /> P9<br />\
    <img src="styles/legend/Rotas_2_10.png" /> <br />' });

lyr_GoogleHybrid_0.setVisible(true);lyr_Zonas_1.setVisible(true);lyr_Rotas_2.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_Zonas_1,lyr_Rotas_2];
lyr_Zonas_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'DIST_ID': 'DIST_ID', 'DIST_NAME': 'DIST_NAME', 'SHAPE_Length': 'SHAPE_Length', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Rotas_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Toponimia': 'Toponimia', 'Freguesia': 'Freguesia', 'Tipo': 'Tipo', 'ZONA': 'ZONA', 'Shape_Length': 'Shape_Length', });
lyr_Zonas_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'DIST_ID': 'Range', 'DIST_NAME': 'TextEdit', 'SHAPE_Length': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_Rotas_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'Toponimia': 'TextEdit', 'Freguesia': 'TextEdit', 'Tipo': 'TextEdit', 'ZONA': 'TextEdit', 'Shape_Length': 'TextEdit', });
lyr_Zonas_1.set('fieldLabels', {'OBJECTID': 'hidden field', 'DIST_ID': 'hidden field', 'DIST_NAME': 'inline label - visible with data', 'SHAPE_Length': 'hidden field', 'SHAPE_Area': 'hidden field', });
lyr_Rotas_2.set('fieldLabels', {'OBJECTID': 'hidden field', 'Toponimia': 'inline label - always visible', 'Freguesia': 'inline label - always visible', 'Tipo': 'hidden field', 'ZONA': 'inline label - always visible', 'Shape_Length': 'hidden field', });
lyr_Rotas_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});