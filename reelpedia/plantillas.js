// Plantillas: cada una combina letra, transiciones, movimiento, acomodo, filtro, efectos y música.
export const CATS={todas:'Todas',moda:'De moda',fino:'Elegantes',retro:'Retro',venta:'Para vender',vida:'Fiesta y familia'};
const p=(n,c,o)=>({n,c,beats:4,tr:.45,tx:'limpio',tt:['disolver'],mov:'suave',lay:'lleno',fil:'natural',ef:[],color:'#ff6a00',m:'impulso',...o});
export const PLANTILLAS={
 dinamico:p('Dinámico','moda',{tx:'bloque',tt:['latigov','latigo','zoom'],mov:'golpe',tr:.3,ef:['destello']}),
 velocidad:p('Velocidad','moda',{tx:'contorno',tt:['zoom','latigo','giro'],mov:'velocidad',tr:.34,m:'phonk',fil:'contraste',ef:['temblor'],color:'#ff2d2d'}),
 glitch:p('Glitch','moda',{tx:'bloque',tt:['glitch','pixel'],mov:'golpe',tr:.3,m:'trap',fil:'frio',ef:['glitch'],color:'#19e3ff'}),
 zoom3d:p('Zoom 3D','moda',{tx:'limpio',tt:['zoom','disolver'],mov:'acerca',prof:true,m:'retro80',ef:['fuga']}),
 karaoke:p('Palabra por palabra','moda',{tx:'karaoke',tt:['corte','zoom'],mov:'golpe',tr:.25,m:'reggaeton',color:'#f7d038'}),
 fotodump:p('Foto dump','moda',{lay:'collage',tx:'manuscrita',tt:['empuje','tiras'],mov:'golpe',beats:4,m:'lofi',fil:'suave',ef:['grano'],color:'#ff8a1f'}),
 neon:p('Neón','moda',{tx:'neon',tt:['flash','glitch'],mov:'vaiven',m:'retro80',fil:'noche',ef:['bokeh'],color:'#ff3fa4'}),
 elegante:p('Elegante','fino',{tx:'elegante',tt:['disolver','cortina'],tr:.8,m:'seda'}),
 cine:p('Cine','fino',{tx:'elegante',tt:['disolver','negro'],tr:1,mov:'acerca',m:'cine',fil:'noche',ef:['barras','grano'],color:'#e8c99a',beats:4}),
 revista:p('Revista','fino',{lay:'revista',tx:'revista',tt:['cortina','empuje'],tr:.6,m:'l:compy-jazz',color:'#c2410c'}),
 minimal:p('Minimal','fino',{lay:'marco',tx:'limpio',tt:['disolver','iris'],tr:.6,m:'l:study-and-relax',color:'#ffffff'}),
 lujo:p('Lujo','fino',{tx:'elegante',tt:['iris','cortina'],tr:.9,mov:'acerca',m:'seda',fil:'contraste',ef:['brillos','linea'],color:'#d9b36c'}),
 vhs:p('VHS','retro',{tx:'maquina',tt:['glitch','corte'],mov:'vaiven',tr:.3,m:'retro80',fil:'vintage',ef:['vhs'],color:'#ffffff'}),
 pelicula:p('Película vieja','retro',{lay:'cinta',tx:'manuscrita',tt:['quemado','flash'],tr:.5,mov:'vaiven',m:'l:compy-jazz',fil:'calido',ef:['grano','fuga'],color:'#ffb35c'}),
 polaroid:p('Polaroid','retro',{lay:'polaroid',tx:'cinta',tt:['corte'],tr:.02,mov:'quieto',m:'l:be-chillin',fil:'suave',color:'#ff8a1f'}),
 ochentas:p('Años 80','retro',{tx:'cromo',tt:['tiras','zoom'],mov:'golpe',tr:.4,m:'l:soundtrack-from-the-starcourt-mall',fil:'duotono',ef:['lineas'],color:'#ff2fa0'}),
 camara2000:p('Cámara 2000','retro',{tx:'maquina',tt:['flash'],tr:.2,mov:'vaiven',m:'l:limit-70',fil:'vivido',ef:['fecha','destello'],color:'#ff9a2e'}),
 blancoynegro:p('Blanco y negro','retro',{tx:'contorno',tt:['negro','disolver'],tr:.6,mov:'acerca',m:'l:patron-saint-of-heists',fil:'byn',ef:['grano'],color:'#ffffff'}),
 comparar:p('Antes y después','venta',{lay:'par',tx:'limpio',tt:['empuje'],m:'calle'}),
 ivantra:p('Paneles','venta',{tx:'bloque',tt:['panel'],tr:.6,mov:'acerca',m:'impulso',ef:['linea'],color:'#ff6a00'}),
 promo:p('Promoción','venta',{tx:'cinta',tt:['tiras','zoom'],mov:'golpe',tr:.35,m:'l:downtown-boogie',fil:'vivido',ef:['temblor'],color:'#f7d038'}),
 catalogo:p('Catálogo','venta',{lay:'catalogo',tx:'limpio',tt:['empuje','cortina'],tr:.5,m:'l:funkeriffic',color:'#ff6a00'}),
 grabando:p('Detrás de cámaras','venta',{tx:'maquina',tt:['corte','flash'],tr:.2,mov:'vaiven',m:'calle',ef:['rec'],color:'#ff3b30'}),
 fiesta:p('Fiesta','vida',{tx:'cinta',tt:['giro','zoom','latigo'],mov:'golpe',tr:.35,m:'fiesta',fil:'vivido',ef:['confeti'],color:'#ff3fa4'}),
 recuerdos:p('Recuerdos','vida',{lay:'polaroid',tx:'manuscrita',tt:['corte'],tr:.02,mov:'quieto',m:'l:kalimba-relaxation-music',fil:'calido',ef:['bokeh'],color:'#e07a3f'}),
 viaje:p('Viaje','vida',{tx:'manuscrita',tt:['latigo','quemado'],mov:'acerca',tr:.45,m:'l:be-jammin',fil:'calido',ef:['fuga'],color:'#ffd23f'}),
 amor:p('Romántico','vida',{tx:'elegante',tt:['disolver','iris'],tr:.9,mov:'suave',m:'l:wisdom-in-the-sun',fil:'suave',ef:['corazones'],color:'#ff8fa8'}),
 navidad:p('Invierno','vida',{tx:'manuscrita',tt:['disolver','iris'],tr:.8,m:'l:kalimba-relaxation-music',fil:'frio',ef:['nieve','brillos'],color:'#ffffff'})};
export const LETRAS={elegante:'Elegante',bloque:'Bloque',limpio:'Limpia',karaoke:'Palabra',contorno:'Contorno',neon:'Neón',cinta:'Cinta',manuscrita:'A mano',maquina:'Máquina',cromo:'Ochentas',revista:'Revista'};
export const TRANS={disolver:'Disolver',cortina:'Cortina',latigo:'Látigo',latigov:'Látigo vertical',zoom:'Zoom',giro:'Giro',glitch:'Glitch',quemado:'Luz quemada',flash:'Flash',negro:'A negro',iris:'Círculo',tiras:'Tiras',panel:'Panel diagonal',empuje:'Empuje',pixel:'Pixeles',corte:'Corte directo'};
export const EFECTOS={destello:'Destello',temblor:'Temblor',glitch:'Glitch',vhs:'VHS',grano:'Grano',fuga:'Luz de fuga',lineas:'Líneas de TV',barras:'Barras de cine',brillos:'Brillos',bokeh:'Luces suaves',confeti:'Confeti',corazones:'Corazones',nieve:'Nieve',fecha:'Fecha de cámara',rec:'Grabando',linea:'Marco fino'};
export const FILTROS={natural:'Natural',vivido:'Vívido',contraste:'Contraste',calido:'Cálido',frio:'Frío',suave:'Suave',vintage:'Vintage',noche:'Noche',duotono:'Dos tonos',byn:'Blanco y negro'};
export const MOVS={suave:'Suave',acerca:'Acercar',golpe:'Al golpe',velocidad:'Velocidad',vaiven:'En mano',quieto:'Quieto'};
/* junta la plantilla con lo que la persona cambió a mano */
export function resuelve(cfg){const P=PLANTILLAS[cfg.estilo]||PLANTILLAS.elegante;return{...P,tx:cfg.tx||P.tx,tt:cfg.tt?[cfg.tt]:P.tt,tr:cfg.tt&&cfg.tt!=='corte'?Math.max(P.tr,.4):P.tr,fil:cfg.fil||P.fil,ef:cfg.ef||P.ef,mov:cfg.mov||P.mov}}
