var wms_layers = [];

var format_dep_Loreto_0 = new ol.format.GeoJSON();
var features_dep_Loreto_0 = format_dep_Loreto_0.readFeatures(json_dep_Loreto_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_dep_Loreto_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_dep_Loreto_0.addFeatures(features_dep_Loreto_0);
var lyr_dep_Loreto_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_dep_Loreto_0, 
                style: style_dep_Loreto_0,
                popuplayertitle: 'dep_Loreto',
                interactive: true,
                title: '<img src="styles/legend/dep_Loreto_0.png" /> dep_Loreto'
            });
var format_prov_filtrado_loreto_1 = new ol.format.GeoJSON();
var features_prov_filtrado_loreto_1 = format_prov_filtrado_loreto_1.readFeatures(json_prov_filtrado_loreto_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_prov_filtrado_loreto_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_prov_filtrado_loreto_1.addFeatures(features_prov_filtrado_loreto_1);
var lyr_prov_filtrado_loreto_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_prov_filtrado_loreto_1, 
                style: style_prov_filtrado_loreto_1,
                popuplayertitle: 'prov_filtrado_loreto',
                interactive: true,
    title: 'prov_filtrado_loreto<br />\
    <img src="styles/legend/prov_filtrado_loreto_1_0.png" /> ALTO AMAZONAS<br />\
    <img src="styles/legend/prov_filtrado_loreto_1_1.png" /> DATEM DEL MARAÑON<br />\
    <img src="styles/legend/prov_filtrado_loreto_1_2.png" /> LORETO<br />\
    <img src="styles/legend/prov_filtrado_loreto_1_3.png" /> MARISCAL RAMON CASTILLA<br />\
    <img src="styles/legend/prov_filtrado_loreto_1_4.png" /> MAYNAS<br />\
    <img src="styles/legend/prov_filtrado_loreto_1_5.png" /> REQUENA<br />\
    <img src="styles/legend/prov_filtrado_loreto_1_6.png" /> UCAYALI<br />\
    <img src="styles/legend/prov_filtrado_loreto_1_7.png" /> <br />' });
var format_rios_LORETO_2 = new ol.format.GeoJSON();
var features_rios_LORETO_2 = format_rios_LORETO_2.readFeatures(json_rios_LORETO_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rios_LORETO_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rios_LORETO_2.addFeatures(features_rios_LORETO_2);
var lyr_rios_LORETO_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rios_LORETO_2, 
                style: style_rios_LORETO_2,
                popuplayertitle: 'rios_LORETO',
                interactive: true,
                title: '<img src="styles/legend/rios_LORETO_2.png" /> rios_LORETO'
            });
var format_rutas_LORETO_3 = new ol.format.GeoJSON();
var features_rutas_LORETO_3 = format_rutas_LORETO_3.readFeatures(json_rutas_LORETO_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rutas_LORETO_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rutas_LORETO_3.addFeatures(features_rutas_LORETO_3);
var lyr_rutas_LORETO_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rutas_LORETO_3, 
                style: style_rutas_LORETO_3,
                popuplayertitle: 'rutas_LORETO',
                interactive: true,
                title: '<img src="styles/legend/rutas_LORETO_3.png" /> rutas_LORETO'
            });
var format_centros_educa_loretolistado_iiee1_4 = new ol.format.GeoJSON();
var features_centros_educa_loretolistado_iiee1_4 = format_centros_educa_loretolistado_iiee1_4.readFeatures(json_centros_educa_loretolistado_iiee1_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_centros_educa_loretolistado_iiee1_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_centros_educa_loretolistado_iiee1_4.addFeatures(features_centros_educa_loretolistado_iiee1_4);
var lyr_centros_educa_loretolistado_iiee1_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_centros_educa_loretolistado_iiee1_4, 
                style: style_centros_educa_loretolistado_iiee1_4,
                popuplayertitle: 'centros_educa_loreto-listado_iiee (1)',
                interactive: true,
                title: '<img src="styles/legend/centros_educa_loretolistado_iiee1_4.png" /> centros_educa_loreto-listado_iiee (1)'
            });

lyr_dep_Loreto_0.setVisible(true);lyr_prov_filtrado_loreto_1.setVisible(true);lyr_rios_LORETO_2.setVisible(true);lyr_rutas_LORETO_3.setVisible(true);lyr_centros_educa_loretolistado_iiee1_4.setVisible(true);
var layersList = [lyr_dep_Loreto_0,lyr_prov_filtrado_loreto_1,lyr_rios_LORETO_2,lyr_rutas_LORETO_3,lyr_centros_educa_loretolistado_iiee1_4];
lyr_dep_Loreto_0.set('fieldAliases', {'fid': 'fid', 'NOMBDEP': 'NOMBDEP', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', });
lyr_prov_filtrado_loreto_1.set('fieldAliases', {'fid': 'fid', 'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'NOMBPROV', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', 'hiper_wiki': 'hiper_wiki', 'hiper_imagen': 'hiper_imagen', 'hiper_video': 'hiper_video', });
lyr_rios_LORETO_2.set('fieldAliases', {'fid': 'fid', 'Rasgo_Prin': 'Rasgo_Prin', 'Rasgo_Secu': 'Rasgo_Secu', 'Nombre': 'Nombre', 'Longitud': 'Longitud', });
lyr_rutas_LORETO_3.set('fieldAliases', {'fid': 'fid', 'RODADURA': 'RODADURA', 'COD_DS11': 'COD_DS11', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', 'SENTIDO': 'SENTIDO', 'BASE': 'BASE', 'DATA': 'DATA', 'FECHA_ACTU': 'FECHA_ACTU', 'FUENTE': 'FUENTE', 'COD_RODADU': 'COD_RODADU', 'NOMBDIST': 'NOMBDIST', 'CAPITAL': 'CAPITAL', });
lyr_centros_educa_loretolistado_iiee1_4.set('fieldAliases', {'fid': 'fid', 'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel / Modalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_dep_Loreto_0.set('fieldImages', {'fid': '', 'NOMBDEP': '', 'COUNT': '', 'FIRST_IDDP': '', 'HECTARES': '', });
lyr_prov_filtrado_loreto_1.set('fieldImages', {'fid': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDPR': 'TextEdit', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'TextEdit', 'LAST_DCTO': 'TextEdit', 'LAST_LEY': 'TextEdit', 'FIRST_FECH': 'TextEdit', 'LAST_FECHA': 'TextEdit', 'MIN_SHAPE_': 'TextEdit', 'ha': 'TextEdit', 'hiper_wiki': 'TextEdit', 'hiper_imagen': 'TextEdit', 'hiper_video': 'TextEdit', });
lyr_rios_LORETO_2.set('fieldImages', {'fid': 'TextEdit', 'Rasgo_Prin': 'TextEdit', 'Rasgo_Secu': 'TextEdit', 'Nombre': 'TextEdit', 'Longitud': 'TextEdit', });
lyr_rutas_LORETO_3.set('fieldImages', {'fid': 'TextEdit', 'RODADURA': 'TextEdit', 'COD_DS11': 'TextEdit', 'COD_DS12': 'TextEdit', 'TRAY_DS12': 'TextEdit', 'TRAY_DS11': 'TextEdit', 'UBIGEO': 'TextEdit', 'DEP': 'TextEdit', 'PROV': 'TextEdit', 'COD_DEP': 'TextEdit', 'COD_PROV': 'TextEdit', 'LONG_KM': 'TextEdit', 'OBS': 'TextEdit', 'SENTIDO': 'TextEdit', 'BASE': 'TextEdit', 'DATA': 'TextEdit', 'FECHA_ACTU': 'TextEdit', 'FUENTE': 'TextEdit', 'COD_RODADU': 'TextEdit', 'NOMBDIST': 'TextEdit', 'CAPITAL': 'TextEdit', });
lyr_centros_educa_loretolistado_iiee1_4.set('fieldImages', {'fid': 'TextEdit', 'Código Modular': 'TextEdit', 'Anexo': 'TextEdit', 'Nombre de SS.EE.': 'TextEdit', 'Ubigeo': 'TextEdit', 'Departamento': 'TextEdit', 'Provincia': 'TextEdit', 'Distrito': 'TextEdit', 'Código DRE/UGEL': 'TextEdit', 'DRE / UGEL': 'TextEdit', 'Centro Poblado': 'TextEdit', 'Código Centro Poblado': 'TextEdit', 'Código Local': 'TextEdit', 'Dirección': 'TextEdit', 'Nivel / Modalidad': 'TextEdit', 'Gestion / Dependencia': 'TextEdit', 'Altitud': 'TextEdit', 'Fuente de coordenadas': 'TextEdit', });
lyr_dep_Loreto_0.set('fieldLabels', {'fid': 'no label', 'NOMBDEP': 'no label', 'COUNT': 'no label', 'FIRST_IDDP': 'no label', 'HECTARES': 'no label', });
lyr_prov_filtrado_loreto_1.set('fieldLabels', {'fid': 'no label', 'COUNT': 'no label', 'FIRST_IDPR': 'no label', 'NOMBPROV': 'no label', 'FIRST_NOMB': 'no label', 'LAST_DCTO': 'no label', 'LAST_LEY': 'no label', 'FIRST_FECH': 'no label', 'LAST_FECHA': 'no label', 'MIN_SHAPE_': 'no label', 'ha': 'no label', 'hiper_wiki': 'no label', 'hiper_imagen': 'no label', 'hiper_video': 'no label', });
lyr_rios_LORETO_2.set('fieldLabels', {'fid': 'no label', 'Rasgo_Prin': 'no label', 'Rasgo_Secu': 'no label', 'Nombre': 'no label', 'Longitud': 'no label', });
lyr_rutas_LORETO_3.set('fieldLabels', {'fid': 'no label', 'RODADURA': 'no label', 'COD_DS11': 'no label', 'COD_DS12': 'no label', 'TRAY_DS12': 'no label', 'TRAY_DS11': 'no label', 'UBIGEO': 'no label', 'DEP': 'no label', 'PROV': 'no label', 'COD_DEP': 'no label', 'COD_PROV': 'no label', 'LONG_KM': 'no label', 'OBS': 'no label', 'SENTIDO': 'no label', 'BASE': 'no label', 'DATA': 'no label', 'FECHA_ACTU': 'no label', 'FUENTE': 'no label', 'COD_RODADU': 'no label', 'NOMBDIST': 'no label', 'CAPITAL': 'no label', });
lyr_centros_educa_loretolistado_iiee1_4.set('fieldLabels', {'fid': 'no label', 'Código Modular': 'no label', 'Anexo': 'no label', 'Nombre de SS.EE.': 'no label', 'Ubigeo': 'no label', 'Departamento': 'no label', 'Provincia': 'no label', 'Distrito': 'no label', 'Código DRE/UGEL': 'no label', 'DRE / UGEL': 'no label', 'Centro Poblado': 'no label', 'Código Centro Poblado': 'no label', 'Código Local': 'no label', 'Dirección': 'no label', 'Nivel / Modalidad': 'no label', 'Gestion / Dependencia': 'no label', 'Altitud': 'no label', 'Fuente de coordenadas': 'no label', });
lyr_centros_educa_loretolistado_iiee1_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});