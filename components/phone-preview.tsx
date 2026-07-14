import { Check, LockKeyhole, ShieldCheck } from "lucide-react";

export function PhonePreview() {
  return (
    <div className="phoneStage" aria-label="Vista previa de la aplicación PuntoUno">
      <div className="phoneShadow" />
      <div className="phoneShell">
        <div className="phoneSpeaker" />
        <div className="phoneScreen">
          <div className="phoneTopbar">
            <span className="phoneWordmark">PuntoUno</span>
            <span className="screenLock"><LockKeyhole size={14} aria-hidden="true" /></span>
          </div>
          <div className="screenIntro">
            <span>Simulación informativa</span>
            <strong>$5,000 <small>MXN</small></strong>
            <p>Plazo de 120 días</p>
          </div>
          <div className="screenSummary">
            <div><span>Interés</span><strong>$540</strong></div>
            <div><span>IVA</span><strong>$86</strong></div>
            <div className="screenTotal"><span>Total estimado</span><strong>$5,626</strong></div>
          </div>
          <div className="screenAction">Continuar</div>
          <div className="screenSecurity">
            <ShieldCheck size={16} aria-hidden="true" /> Datos protegidos
          </div>
        </div>
      </div>
      <div className="phoneNote phoneNoteTop"><Check size={15} aria-hidden="true" /> 100% digital</div>
      <div className="phoneNote phoneNoteBottom"><ShieldCheck size={15} aria-hidden="true" /> Información clara</div>
    </div>
  );
}
