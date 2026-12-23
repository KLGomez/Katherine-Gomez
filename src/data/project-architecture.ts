import type { ProjectSlug } from './portfolio.data';

export type ArchitectureSlug = Exclude<ProjectSlug, 'codescribe-ai'>;
type Copy = readonly [spanish: string, english: string];
export type FlowNode = readonly [
  x: number, y: number, width: number, phase: number,
  title: Copy, subtitle: Copy, shape?: 'decision' | 'output',
];
export type FlowEdge = readonly [path: string, phase: number, signal?: boolean];
type Journey = {
  title: Copy;
  takeaway: Copy;
  card: readonly [Copy, Copy, Copy];
  lanes: readonly [Copy, Copy, Copy];
  phases: readonly [Copy, Copy][];
  nodes: readonly FlowNode[];
  edges: readonly FlowEdge[];
  labels?: readonly [x: number, y: number, label: Copy][];
};

export const projectArchitecture: Record<ArchitectureSlug, Journey> = {
  evengo: {
    title: ['Una respuesta aunque falle un proveedor', 'One response even when a provider fails'],
    takeaway: ['El itinerario puede seguir aunque falle el modelo principal.', 'The itinerary still works if the primary model fails.'],
    card: [['Datos y clima', 'Events + weather'], ['Proveedores alternativos', 'Provider fallback'], ['Itinerario', 'Itinerary']],
    lanes: [['01 · App React','01 · React app'],['02 · Herramientas','02 · Agent tools'],['03 · Respuesta','03 · Response']],
    phases: [
      [['Pedido', 'Request'], ['React envía la consulta con el contexto de la salida que la persona está armando.', 'React submits the question with context about the outing the user is planning.']],
      [['Datos antes de generar', 'Data before generation'], ['Las herramientas reúnen eventos y pronóstico. El backend reduce el contexto que envía al modelo.', 'Tools gather events and weather. The backend trims the context sent to the model.']],
      [['Respuesta y plan alternativo', 'Response and fallback'], ['Gemini es la primera opción. Ante un fallo, el servicio puede pasar a Groq; si tampoco responde, usa una respuesta estática.', 'Gemini is the first option. On failure the service can fall back to Groq, and then to a static response if needed.']],
      [['Volver al itinerario', 'Back to the itinerary'], ['React recibe los resultados y, cuando están disponibles, permite llevar eventos a la agenda.', 'React receives the response and lets the user add available events to their itinerary.']],
    ],
    nodes: [
      [40,104,213,1,['Pide una recomendación','Ask for a recommendation'],['Eventos según plan y clima','Events based on plan and weather']],
      [317,104,228,2,['Eventos y pronóstico','Events and forecast'],['Datos públicos · contexto reducido','Public data · trimmed context']],
      [611,104,338,3,['Gemini','Gemini'],['Proveedor principal','Primary provider']],
      [654,198,253,3,['¿El proveedor responde?','Did it respond?'],['Usar o cambiar de proveedor','Use or switch provider'],'decision'],
      [611,308,160,3,['Groq','Groq'],['Primera alternativa','First fallback']],
      [790,308,159,3,['Respuesta estática','Static response'],['Si ambos fallan','If both fail']],
      [611,423,338,4,['Entrega la respuesta','Return the response'],['SSE cuando hay respuesta del modelo','SSE for model responses'],'output'],
      [40,423,213,4,['Muestra las opciones','Show the options'],['Agenda e itinerario','Agenda and itinerary'],'output'],
    ],
    edges: [['M253 133 H311',1],['M545 133 H605',2],['M780 162 V192',3],['M711 244 V271 H691 V301',3],['M771 337 H784',3],['M848 243 H964 V451 H955',3],['M691 366 V391 H780',4,true],['M869 366 V391 H780 V416',4],['M611 451 H260',4]],
    labels: [[650,289,['Falla','Failure']],[828,289,['Si falla Groq','If Groq fails']],[915,258,['Responde','Responds']]],
  },
  gitsos: {
    title: ['Dos herramientas, dos formas de ayudar', 'Two tools, two ways to help'],
    takeaway: ['El asistente web orienta; la extensión ayuda sin conexión.', 'The web assistant guides; the extension works offline.'],
    card: [['Consulta de Git','Git question'],['Web o editor','Web or editor'],['Pasos revisables','Steps to review']],
    lanes: [['01 · Punto de entrada','01 · Entry point'],['02 · Ayuda de Git','02 · Git guidance'],['03 · Control del usuario','03 · User control']],
    phases: [
      [['Elegir dónde consultar','Choose where to ask'],['GitSOS tiene dos recorridos independientes: la guía en la web y la extensión en VS Code. Uno no necesita al otro.','GitSOS has two independent paths: the web guide and the VS Code extension. Neither depends on the other.']],
      [['Web con asistencia','Assistance on the web'],['La guía de Git se complementa con respuestas de Gemini en streaming. La persona revisa las indicaciones antes de usarlas.','The Git guide is complemented by streaming Gemini answers. The user reviews the suggestions before applying them.']],
      [['Extensión sin conexión','Offline extension'],['VS Code ofrece un catálogo local de comandos y valida la selección. La extensión no necesita enviar esa consulta al asistente web.','VS Code provides a local command catalog and validates the selection without sending the query to the web assistant.']],
      [['Confirmación humana','Human confirmation'],['Las operaciones irreversibles requieren confirmación explícita en la extensión. La sugerencia web es una guía, no una ejecución.','Irreversible operations require explicit confirmation in the extension. A web suggestion is guidance, not execution.']],
    ],
    nodes: [
      [40,121,213,1,['Duda desde la web','Question in the web app'],['Guía interactiva de Git','Interactive Git guide']],
      [317,121,228,2,['Asistente Gemini','Gemini assistant'],['Respuesta en streaming','Streaming answer']],
      [610,121,338,2,['Lee la recomendación','Review the suggestion'],['La web no ejecuta el comando','The web does not execute the command'],'output'],
      [40,316,213,1,['Duda desde VS Code','Question in VS Code'],['Extensión local · sin conexión','Local extension · offline']],
      [317,316,228,3,['Catálogo local','Local catalog'],['Valida la selección','Validates the selection']],
      [610,316,338,4,['Confirmación humana','Human confirmation'],['Antes de operaciones irreversibles','Before irreversible operations'],'decision'],
    ],
    edges: [['M253 150 H311',2],['M545 150 H604',2],['M253 345 H311',3],['M545 345 H604',4]],
    labels: [[44,100,['RECORRIDO WEB','WEB PATH']],[44,295,['RECORRIDO SIN CONEXIÓN','OFFLINE PATH']]],
  },
  medora: {
    title: ['Agenda y copiloto, con responsabilidades separadas', 'Scheduling and copilot, with separate responsibilities'],
    takeaway: ['CORA consulta contexto; la decisión queda con el profesional.', 'CORA reads context; the clinician makes the decision.'],
    card: [['Consultorio','Practice'],['CORA: solo lectura','CORA: read-only'],['Revisión profesional','Clinician review']],
    lanes: [['01 · Profesional','01 · Clinician'],['02 · Plataforma','02 · Platform'],['03 · Resultado','03 · Outcome']],
    phases: [
      [['Turno','Appointment'],['La plataforma registra el turno como parte de la agenda. Ese flujo no depende del copiloto.','The platform records the appointment in the calendar. That workflow does not depend on the copilot.']],
      [['Avisos','Notifications'],['La agenda genera confirmaciones y recordatorios. Si falla un canal previsto, el flujo contempla otro aviso.','The calendar triggers confirmations and reminders, with an alternative notification path if a configured channel fails.']],
      [['Contexto de solo lectura','Read-only context'],['En la consulta, el profesional puede pedir contexto a CORA. El servicio trabaja sobre datos autorizados en solo lectura.','During a consultation, the clinician can request context from CORA. The service reads only authorized data.']],
      [['Revisión profesional','Clinician review'],['CORA devuelve una propuesta. El profesional la revisa; el copiloto no escribe por su cuenta en la historia clínica.','CORA returns a draft for clinician review; the copilot does not write to the record on its own.']],
    ],
    nodes: [
      [40,121,213,1,['Agenda un turno','Book an appointment'],['Operación del consultorio','Practice operation']],
      [317,121,228,1,['Agenda de Medora','Medora calendar'],['Registra el turno','Stores the appointment']],
      [610,121,338,2,['Recordatorio','Reminder'],['Confirmación y canal alternativo','Confirmation and fallback channel'],'output'],
      [40,316,213,3,['Abre la consulta','Open a consultation'],['Pedido del profesional','Clinician request']],
      [317,316,228,3,['CORA · FastAPI','CORA · FastAPI'],['Solo lectura · contexto autorizado','Read-only · authorized context']],
      [610,316,338,4,['Revisión profesional','Clinician review'],['Propuesta sin escritura automática','Draft without automatic writes'],'decision'],
    ],
    edges: [['M253 150 H311',1],['M545 150 H604',2],['M253 345 H311',3],['M545 345 H604',4]],
    labels: [[44,100,['AGENDA','SCHEDULING']],[44,295,['CONSULTA CON COPILOTO','COPILOT DURING CONSULTATION']]],
  },
  presupuestapp: {
    title: ['Dos compras en el mismo mes', 'Two purchases in the same month'],
    takeaway: ['La app combina compras distintas y pide revisar los cambios incompatibles.', 'The app merges separate purchases and flags incompatible edits for review.'],
    card: [['Borrador','Draft'],['Fusión de tres vías','Three-way merge'],['Presupuesto familiar','Household budget']],
    lanes: [['01 · Dispositivo','01 · Device'],['02 · Supabase','02 · Supabase'],['03 · Sincronización','03 · Sync']],
    phases: [
      [['Sin conexión','Offline'],['Una persona registra el supermercado sin conexión. La app guarda el borrador y la versión de partida.','One person records groceries offline. The app saves the draft and its starting version.']],
      [['Cambios remotos','Remote changes'],['Otra persona registra la factura de luz. Al reconectar, el dispositivo consulta las novedades del espacio familiar.','Another person records an electricity bill. On reconnect, the device checks the shared workspace for updates.']],
      [['Fusión de tres vías','Three-way merge'],['El cliente compara la base con las versiones local y remota. Identifica cada compra por su ID y comprueba sus vínculos.','The client compares the base, local and remote versions. It matches purchases by ID and checks their links.']],
      [['Resultado','Outcome'],['Ambos gastos se conservan. Con Delta Sync se envía solo el mes modificado. Si dos importes del mismo gasto se contradicen, la app pide una revisión.','Both expenses are retained. Delta Sync sends only the changed month. Conflicting amounts on the same expense require review.']],
    ],
    nodes: [
      [40,104,213,1,['Compra local','Local purchase'],['Borrador en localStorage','Draft in localStorage']],
      [317,104,228,2,['Supabase','Supabase'],['Revisión compartida','Shared revision']],
      [611,104,338,3,['Fusión de tres vías','Three-way merge'],['Base, local y remota','Base, local and remote']],
      [654,198,253,3,['¿Son compatibles?','Compatible edits?'],['Cambios por gasto','Changes by expense'],'decision'],
      [611,309,160,4,['Combinar','Merge'],['Delta Sync','Delta Sync'],'output'],
      [790,309,159,4,['Revisar','Review'],['Conflicto','Conflict']],
      [40,423,213,4,['Estado del mes','Month status'],['Guardado o pendiente','Saved or pending'],'output'],
    ],
    edges: [['M253 133 H311',1],['M545 133 H605',2],['M780 162 V192',3],['M709 243 V271 H691 V302',4],['M850 243 V271 H869 V302',4],['M691 367 V391 H780',4,false],['M869 367 V391 H780 V452 H260',4]],
    labels: [[662,290,['SÍ','YES']],[892,290,['NO','NO']]],
  },
  gogym: {
    title: ['El último cupo se confirma una sola vez', 'The last spot is confirmed only once'],
    takeaway: ['La disponibilidad se comprueba en la operación que reserva el cupo.', 'Availability is checked by the operation that reserves the spot.'],
    card: [['Reserva de clase','Class booking'],['Cupo atómico','Atomic capacity check'],['Respuesta de la app','App response']],
    lanes: [['01 · Socio','01 · Member'],['02 · API','02 · API'],['03 · Datos y resultado','03 · Data and outcome']],
    phases: [
      [['Solicitud','Request'],['El socio elige una clase desde el portal. Dos personas pueden solicitar el último lugar al mismo tiempo.','A member picks a class in the portal. Two members can request the last spot at the same time.']],
      [['Validación del servidor','Server validation'],['NestJS valida el acceso y aplica las reglas de inscripción en el servidor.','NestJS verifies access and applies booking rules on the server.']],
      [['Decisión atómica','Atomic decision'],['MongoDB comprueba que quede cupo en la misma operación que incrementa la ocupación. Un índice único ayuda a impedir inscripciones repetidas.','MongoDB checks remaining capacity in the same operation that increments occupancy. A unique index helps prevent duplicate bookings.']],
      [['Resultado','Outcome'],['Si la operación obtiene un cupo, se confirma la reserva. Si otro socio tomó el último lugar, la interfaz avisa que la clase está completa.','If the operation claims a spot, the booking is confirmed. If someone else took the final spot, the interface shows that the class is full.']],
    ],
    nodes: [
      [40,104,213,1,['Solicita una reserva','Book a class'],['Portal de socios','Member portal']],
      [317,104,228,2,['NestJS valida el acceso','NestJS checks access'],['Reglas de inscripción','Booking rules']],
      [611,104,338,3,['MongoDB · operación atómica','MongoDB · atomic update'],['Verifica y toma el cupo en un paso','Check and claim in one operation']],
      [654,198,253,3,['¿Queda cupo?','Is there capacity?'],['Resultado de la operación','Operation result'],'decision'],
      [611,309,160,4,['Reserva confirmada','Booking confirmed'],['Se registra la inscripción','Booking recorded'],'output'],
      [790,309,159,4,['Sin cupo','No spots left'],['No confirma la reserva','No confirmation']],
      [40,423,213,4,['Muestra el estado','Show the status'],['Confirmado o clase llena','Confirmed or class full'],'output'],
    ],
    edges: [['M253 133 H311',1],['M545 133 H605',2],['M780 162 V192',3],['M709 243 V271 H691 V302',4],['M850 243 V271 H869 V302',4],['M691 367 V391 H780',4,false],['M869 367 V391 H780 V452 H260',4]],
    labels: [[662,290,['SÍ','YES']],[892,290,['NO','NO']]],
  },
};
