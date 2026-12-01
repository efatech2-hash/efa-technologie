import { Download, Smartphone, ShieldCheck, Clock } from 'lucide-react';
import { EFA_PRODUCTS, EFA_ALL_APKS } from '../data/products';
import { Product } from '../types';
import Image from 'next/image';

interface DownloadsSectionProps {
  onDownloadApk: (product: Product) => void;
}

export default function DownloadsSection({ onDownloadApk }: DownloadsSectionProps) {

  return (
    <section id="telechargements" className="py-20 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase text-[#0A3D8F]">
            <span>Centre de Téléchargement Officiel</span>
            <span aria-hidden="true">·</span>
            <span>Android APK &amp; Web Apps</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Téléchargez nos applications directement
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Installez nos fichiers APK officiels certifiés ou accédez directement à nos applications Web &amp; Mobiles. Chaque solution est vérifiée, légère et 100% sécurisée.
          </p>
        </div>

        {/* 6 App Cards (EFA ACONTA, EFA SUITE, EFA GARDE, EFA SCHOOL, EFA EDO, EFA RESTO-LIVRO) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16 items-stretch">
          {EFA_ALL_APKS.map((apk) => {
            const isRestoLivro = apk.id === 'efa-resto-livro';
            return (
              <div
                key={apk.id}
                className={`p-5 rounded-[16px] shadow-2xs hover:shadow-md transition-all flex flex-col justify-between relative ${
                  isRestoLivro
                    ? 'bg-gradient-to-b from-emerald-50/80 via-white to-amber-50/40 border-2 border-[#059669] ring-1 ring-[#D4AF37]/60 shadow-emerald-600/15'
                    : apk.highlightBorder
                      ? 'bg-white border-2 border-emerald-400 shadow-emerald-500/10'
                      : 'bg-white border border-slate-200/90'
                }`}
              >
                <div>
                  {/* Badges en haut de la carte */}
                  <div className="h-6 mb-1.5 flex items-center gap-1.5 flex-wrap">
                    {apk.isNew && (
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider shadow-xs ${
                          isRestoLivro
                            ? 'border border-[#D4AF37]/60 text-[#F4E08B]'
                            : 'text-white'
                        }`}
                        style={{ backgroundColor: apk.newBadgeColor || '#F97316' }}
                      >
                        NOUVEAU
                      </span>
                    )}
                    {apk.isPopular && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-xs">
                        POPULAIRE
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div
                      className={`bg-white flex items-center justify-center shadow-2xs overflow-hidden shrink-0 ${
                        isRestoLivro ? 'border-2 border-[#D4AF37]' : 'border border-slate-200/90'
                      }`}
                      style={{ width: '48px', height: '48px', borderRadius: '12px' }}
                    >
                      <Image
                        src={apk.logoSrc}
                        alt={`Logo ${apk.name}`}
                        width={48}
                        height={48}
                        loading="lazy"
                        placeholder="empty"
                        className="w-full h-full object-contain"
                        style={{ borderRadius: '12px' }}
                      />
                    </div>
                    <span
                      className={`text-xs font-mono font-semibold px-2 py-1 rounded-md ${
                        isRestoLivro
                          ? 'bg-emerald-900 text-[#F4E08B] border border-[#D4AF37]/40'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {apk.version}
                    </span>
                  </div>

                  <h3 className={`text-lg font-bold leading-tight ${isRestoLivro ? 'text-[#064E3B]' : 'text-slate-900'}`}>
                    {apk.name}
                  </h3>
                  <p className={`text-xs font-semibold mt-0.5 ${isRestoLivro ? 'text-[#047857]' : 'text-[#0A3D8F]'}`}>
                    {apk.subtitle || apk.tagline}
                  </p>
                  {apk.description && (
                    <p className="text-xs text-slate-600 mt-2 mb-4 leading-relaxed">
                      {apk.description}
                    </p>
                  )}

                  <div
                    className={`text-xs text-slate-600 space-y-1.5 py-3 border-y mb-5 ${
                      isRestoLivro ? 'border-emerald-200/80' : 'border-slate-100'
                    }`}
                  >
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 flex items-center gap-1">
                      <span>📦</span> {apk.sizeLabel || 'Taille APK :'}
                    </span>
                    <span className="font-semibold text-slate-800 font-mono">{apk.size}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 flex items-center gap-1">
                      <span>📱</span> Compatibilité :
                    </span>
                    <span className="font-semibold text-slate-800">{apk.compatLabel || 'Android 7.0+'}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Signature :</span>
                    <span className="font-semibold text-emerald-600 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                      <span>Signé EFA Tech</span>
                      {apk.extraInfo && (
                        <span className="text-slate-600 font-medium ml-0.5">
                          + {apk.extraInfo}
                        </span>
                      )}
                    </span>
                  </div>
                </div>
              </div>

              {/* Bouton Télécharger (Doré pour EFA EDO, EFA SCHOOL, EFA RESTO-LIVRO ou APK direct) */}
              {apk.appUrl ? (
                <div className="space-y-2">
                  <a
                    href={apk.appUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-3 py-3 text-xs font-bold text-slate-950 bg-gradient-to-r from-[#D4AF37] via-[#F4E08B] to-[#D4AF37] hover:brightness-105 rounded-xl shadow-md border border-[#B8860B]/40 transition-transform active:scale-[0.98] cursor-pointer text-center"
                    aria-label={`${apk.buttonLabel || "Télécharger l'application"} ${apk.name}`}
                  >
                    <Download className="w-4 h-4 text-slate-950 shrink-0" />
                    <span>{apk.buttonLabel || "Télécharger l'application"}</span>
                  </a>
                  {apk.buttonSubtext && (
                    <p className="text-[11px] text-slate-500 text-center leading-snug">
                      Démo gratuite 10 min - WhatsApp :{' '}
                      <a
                        href="https://wa.me/22896100972?text=Bonjour%20EFA%20TECHNOLOGIE,%20je%20souhaite%20une%20d%C3%A9mo%20gratuite%20de%2010%20min%20pour%20EFA%20RESTO-LIVRO."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-emerald-600 hover:text-emerald-700 underline underline-offset-2"
                      >
                        +228 96 10 09 72
                      </a>
                    </p>
                  )}
                </div>
              ) : apk.isComingSoon ? (
                <div className="relative group/tooltip w-full">
                  <button
                    type="button"
                    disabled
                    className="w-full inline-flex items-center justify-center gap-2 px-3 py-3 text-xs font-bold rounded-xl cursor-not-allowed select-none transition-colors"
                    style={{ backgroundColor: '#E5E7EB', color: '#6B7280' }}
                    aria-label={`${apk.name} - Bientôt Disponible`}
                  >
                    <Clock className="w-4 h-4 text-[#6B7280]" />
                    <span>Bientôt Disponible</span>
                  </button>
                  {/* Tooltip au hover */}
                  <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover/tooltip:flex flex-col items-center z-20">
                    <div className="bg-slate-900 text-white text-[11px] font-semibold py-1.5 px-3 rounded-md shadow-xl whitespace-nowrap">
                      {apk.comingSoonTooltip || 'Bientôt Disponible'}
                    </div>
                    <div className="w-2 h-2 bg-slate-900 rotate-45 -mt-1" />
                  </div>
                </div>
              ) : (
                <a
                  href={apk.apkPath}
                  download={apk.apkFilename}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    console.log(`[EFA Tech] Taille du fichier: ${apk.size} | Téléchargement démarré pour ${apk.apkFilename}`);
                    const productMatch = EFA_PRODUCTS.find((p) => p.id === apk.id) || {
                      id: apk.id,
                      name: apk.name,
                      tagline: apk.tagline,
                      description: `${apk.name} - Version officielle pour Android`,
                      badge: 'APK Officiel',
                      version: apk.version,
                      size: apk.size,
                      webUrl: `https://${apk.id}.vercel.app`,
                      apkPath: apk.apkPath,
                      apkFilename: apk.apkFilename,
                      playStoreStatus: 'Bientôt sur Play Store',
                      features: ['Version officielle signée', 'Installation directe APK'],
                      imageSrc: '',
                      logoSrc: apk.logoSrc,
                      accentColor: '#0A3D8F',
                      category: 'Application Android',
                    };
                    onDownloadApk(productMatch);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-3 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl shadow-xs transition-transform active:scale-[0.98] cursor-pointer"
                >
                  <Download className="w-4 h-4 text-slate-200" />
                  <span>Télécharger ({apk.size})</span>
                </a>
              )}
            </div>
            );
          })}
        </div>

        {/* How to Install Guide */}
        <div className="bg-white p-8 sm:p-10 rounded-2xl border border-slate-200/90 shadow-xs max-w-4xl mx-auto">
          <div className="flex items-center gap-2.5 mb-6 text-slate-900 font-bold text-lg">
            <Smartphone className="w-5 h-5 text-[#0A3D8F]" />
            <h3>Comment installer facilement le fichier APK sur votre smartphone Android ?</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="w-7 h-7 rounded-full bg-[#E8F1FF] text-[#0A3D8F] font-bold text-xs flex items-center justify-center">
                1
              </div>
              <h4 className="text-sm font-bold text-slate-900">1. Téléchargez l'APK</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Cliquez sur le bouton noir ci-dessus pour télécharger directement le fichier APK de l'application de votre choix.
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-7 h-7 rounded-full bg-[#E8F1FF] text-[#0A3D8F] font-bold text-xs flex items-center justify-center">
                2
              </div>
              <h4 className="text-sm font-bold text-slate-900">2. Autorisez la source</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Si Android vous avertit, appuyez sur <em>"Paramètres"</em> puis activez <em>"Autoriser depuis cette source"</em> (ou "Sources inconnues").
              </p>
            </div>

            <div className="space-y-2">
              <div className="w-7 h-7 rounded-full bg-[#E8F1FF] text-[#0A3D8F] font-bold text-xs flex items-center justify-center">
                3
              </div>
              <h4 className="text-sm font-bold text-slate-900">3. Lancez et profitez</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Appuyez sur <em>"Installer"</em>. L'icône de l'application apparaît sur votre écran d'accueil, prête à l'emploi !
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center gap-3 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-[#0A3D8F] shrink-0" />
            <span>
              Tous nos packages APK sont compilés directement par les serveurs d'EFA TECHNOLOGIE à Lomé et garantis sans publicité ni virus.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
