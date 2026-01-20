var wms_layers = [];

var format_desasosajuluu_0 = new ol.format.GeoJSON();
var features_desasosajuluu_0 = format_desasosajuluu_0.readFeatures(json_desasosajuluu_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_desasosajuluu_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_desasosajuluu_0.addFeatures(features_desasosajuluu_0);
var lyr_desasosajuluu_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_desasosajuluu_0, 
                style: style_desasosajuluu_0,
                popuplayertitle: 'desa sosa juluu',
                interactive: true,
                title: '<img src="styles/legend/desasosajuluu_0.png" /> desa sosa juluu'
            });
var format_jalan_1 = new ol.format.GeoJSON();
var features_jalan_1 = format_jalan_1.readFeatures(json_jalan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalan_1.addFeatures(features_jalan_1);
var lyr_jalan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalan_1, 
                style: style_jalan_1,
                popuplayertitle: 'jalan',
                interactive: true,
                title: '<img src="styles/legend/jalan_1.png" /> jalan'
            });
var format_bangunansiginduang2_2 = new ol.format.GeoJSON();
var features_bangunansiginduang2_2 = format_bangunansiginduang2_2.readFeatures(json_bangunansiginduang2_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bangunansiginduang2_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bangunansiginduang2_2.addFeatures(features_bangunansiginduang2_2);
var lyr_bangunansiginduang2_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bangunansiginduang2_2, 
                style: style_bangunansiginduang2_2,
                popuplayertitle: 'bangunan siginduang 2',
                interactive: true,
                title: '<img src="styles/legend/bangunansiginduang2_2.png" /> bangunan siginduang 2'
            });

lyr_desasosajuluu_0.setVisible(true);lyr_jalan_1.setVisible(true);lyr_bangunansiginduang2_2.setVisible(true);
var layersList = [lyr_desasosajuluu_0,lyr_jalan_1,lyr_bangunansiginduang2_2];
lyr_desasosajuluu_0.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_jalan_1.set('fieldAliases', {'id': 'id', 'jalan': 'jalan', });
lyr_bangunansiginduang2_2.set('fieldAliases', {'id': 'id', 'bangunan': 'bangunan', 'foto': 'foto', });
lyr_desasosajuluu_0.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_jalan_1.set('fieldImages', {'id': 'TextEdit', 'jalan': 'TextEdit', });
lyr_bangunansiginduang2_2.set('fieldImages', {'id': 'TextEdit', 'bangunan': 'TextEdit', 'foto': 'ExternalResource', });
lyr_desasosajuluu_0.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_jalan_1.set('fieldLabels', {'id': 'no label', 'jalan': 'no label', });
lyr_bangunansiginduang2_2.set('fieldLabels', {'id': 'no label', 'bangunan': 'no label', 'foto': 'no label', });
lyr_bangunansiginduang2_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});