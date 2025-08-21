import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import {
  CreditCard,
  Smartphone,
  ShieldCheck,
  CheckCircle2,
  TriangleAlert,
  BellRing,
  CircleDollarSign,
  ExternalLink,
  Settings2,
  LayoutDashboard,
  Home as HomeIcon,
} from "lucide-react";

// --- Helpers
const defaultUrls = {
  home: "https://nekss-pay.com",
  purchase: "https://nekss-pay.com/purchase",
  access: "https://nekss-pay.com/access",
  error: "https://nekss-pay.com/error",
  notification: "https://nekss-pay.com/notification",
  chargeback: "https://nekss-pay.com/chargeback",
};

const STORAGE_KEY = "nekss-pay-urls";

const UrlField = ({ id, label, value, onChange, hint }) => (
  <div className="space-y-2">
    <Label htmlFor={id} className="text-sm font-medium">{label}</Label>
    <Input
      id={id}
      placeholder={defaultUrls[id] || "https://www.votresite.com"}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full"
      type="url"
    />
    {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
  </div>
);

const Stat = ({ icon: Icon, label, value }) => (
  <Card className="rounded-2xl shadow-md">
    <CardContent className="flex items-center gap-4 p-5">
      <div className="p-3 rounded-xl bg-white/50 shadow-sm">
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-2xl font-semibold">{value}</p>
      </div>
    </CardContent>
  </Card>
);

const ActionCard = ({ title, description, icon: Icon, cta, onClick }) => (
  <Card className="rounded-2xl hover:shadow-lg transition-shadow">
    <CardHeader className="pb-2">
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-xl bg-white/60 shadow">
          <Icon className="w-5 h-5" />
        </div>
        <CardTitle className="text-base">{title}</CardTitle>
      </div>
    </CardHeader>
    <CardContent className="pt-0">
      <p className="text-sm text-muted-foreground mb-4">{description}</p>
      <Button onClick={onClick} className="w-full gap-2">
        {cta}
        <ExternalLink className="w-4 h-4" />
      </Button>
    </CardContent>
  </Card>
);

export default function App() {
  const [urls, setUrls] = useState(defaultUrls);
  const [saved, setSaved] = useState(false);

  // Load from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setUrls({ ...defaultUrls, ...JSON.parse(raw) });
    } catch {}
  }, []);

  // Save helper
  const saveUrls = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(urls));
    setSaved(true);
    setTimeout(() => setSaved(false), 1200);
  };

  const open = (key) => {
    const href = urls[key];
    if (href) window.open(href, "_blank");
  };

  const gradient = "bg-gradient-to-br from-fuchsia-400 via-sky-400 to-emerald-400";

  const urlFields = useMemo(() => ([
    { id: "home", label: "URL de la page d'accueil" },
    { id: "purchase", label: "URL d'achat" },
    { id: "access", label: "URL d'accès au produit" },
    { id: "error", label: "URL d'erreur" },
    { id: "notification", label: "URL de notification (optionnel)" },
    { id: "chargeback", label: "URL d'impayé (optionnel)" },
  ]), []);

  return (
    <div className={`min-h-screen ${gradient} text-slate-900`}>
      {/* NAV */}
      <header className="sticky top-0 z-10 backdrop-blur supports-[backdrop-filter]:bg-white/40 bg-white/30 border-b border-white/30">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div initial={{ scale: 0.9, rotate: -8 }} animate={{ scale: 1, rotate: 0 }} className="p-2 rounded-xl bg-white shadow">
              <CreditCard className="w-5 h-5" />
            </motion.div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold tracking-tight text-lg">NEKSS-PAY</h1>
                <Badge className="rounded-full">Micropaiement</Badge>
              </div>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <Smartphone className="w-3 h-3" /> Mobile-friendly
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <Button variant="secondary" className="rounded-full gap-2" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <HomeIcon className="w-4 h-4" /> Accueil
            </Button>
            <Button className="rounded-full gap-2" onClick={() => document.getElementById('config')?.scrollIntoView({ behavior: 'smooth' })}>
              <Settings2 className="w-4 h-4" /> Configurer les URLs
            </Button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Paiements rapides, <span className="underline decoration-wavy">micros</span>…
              <br /> Impact <span className="underline">maxi</span>.
            </h2>
            <p className="mt-4 text-base md:text-lg text-slate-700">
              NEKSS-PAY simplifie le micropaiement avec une interface moderne et fluide.
              Configurez vos URLs d’action et commencez à encaisser en quelques clics.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button size="lg" className="gap-2" onClick={() => open('purchase')}>
                <CheckCircle2 className="w-5 h-5" /> Lancer un achat
              </Button>
              <Button size="lg" variant="secondary" className="gap-2" onClick={() => open('access')}>
                <ShieldCheck className="w-5 h-5" /> Accès produit
              </Button>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="">
            <Card className="rounded-2xl shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><LayoutDashboard className="w-5 h-5"/> Mini-dashboard</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <Stat icon={CheckCircle2} label="Transactions aujourd'hui" value="128" />
                  <Stat icon={ShieldCheck} label="Taux de succès" value="98.4%" />
                  <Stat icon={CircleDollarSign} label="Revenus" value="1 235 MAD" />
                </div>
                <div className="mt-6 grid sm:grid-cols-2 gap-4">
                  <ActionCard
                    title="Achat"
                    description="Démarrer un flux de paiement."
                    icon={CheckCircle2}
                    cta="Aller à l'achat"
                    onClick={() => open('purchase')}
                  />
                  <ActionCard
                    title="Accès produit"
                    description="Rediriger après paiement."
                    icon={ShieldCheck}
                    cta="Ouvrir l'accès"
                    onClick={() => open('access')}
                  />
                  <ActionCard
                    title="Erreur"
                    description="Page d'erreur personnalisée."
                    icon={TriangleAlert}
                    cta="Voir l'erreur"
                    onClick={() => open('error')}
                  />
                  <ActionCard
                    title="Notification"
                    description="Webhook / callback de paiement."
                    icon={BellRing}
                    cta="Tester la notification"
                    onClick={() => open('notification')}
                  />
                  <ActionCard
                    title="Impayé"
                    description="Traiter un chargeback/impayé."
                    icon={CircleDollarSign}
                    cta="Gérer l'impayé"
                    onClick={() => open('chargeback')}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* CONFIG */}
      <section id="config" className="max-w-6xl mx-auto px-4 pb-20">
        <Card className="rounded-2xl shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Settings2 className="w-5 h-5"/> Configuration des URLs</CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="urls" className="w-full">
              <TabsList className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 w-full">
                <TabsTrigger value="urls">URLs</TabsTrigger>
                <TabsTrigger value="test-achat">Test achat</TabsTrigger>
                <TabsTrigger value="test-acces">Test accès</TabsTrigger>
                <TabsTrigger value="test-erreur">Test erreur</TabsTrigger>
                <TabsTrigger value="test-notif">Test notif</TabsTrigger>
                <TabsTrigger value="test-impaye">Test impayé</TabsTrigger>
              </TabsList>

              <TabsContent value="urls" className="mt-6">
                <div className="grid md:grid-cols-2 gap-5">
                  {urlFields.map((f) => (
                    <UrlField
                      key={f.id}
                      id={f.id}
                      label={f.label}
                      value={urls[f.id]}
                      onChange={(v) => setUrls((u) => ({ ...u, [f.id]: v }))}
                    />
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button onClick={saveUrls} className="gap-2">
                    <Settings2 className="w-4 h-4" /> Enregistrer
                  </Button>
                  {saved && (
                    <Badge variant="secondary" className="rounded-full">Sauvegardé ✓</Badge>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="test-achat" className="mt-6">
                <p className="text-sm text-muted-foreground mb-3">Cliquez pour ouvrir l'URL d'achat configurée.</p>
                <Button onClick={() => open('purchase')} className="gap-2"><CheckCircle2 className="w-4 h-4"/>Ouvrir l'achat</Button>
              </TabsContent>
              <TabsContent value="test-acces" className="mt-6">
                <p className="text-sm text-muted-foreground mb-3">Cliquez pour ouvrir l'URL d'accès produit configurée.</p>
                <Button onClick={() => open('access')} className="gap-2"><ShieldCheck className="w-4 h-4"/>Ouvrir l'accès</Button>
              </TabsContent>
              <TabsContent value="test-erreur" className="mt-6">
                <p className="text-sm text-muted-foreground mb-3">Cliquez pour ouvrir l'URL d'erreur configurée.</p>
                <Button onClick={() => open('error')} className="gap-2"><TriangleAlert className="w-4 h-4"/>Voir la page erreur</Button>
              </TabsContent>
              <TabsContent value="test-notif" className="mt-6">
                <p className="text-sm text-muted-foreground mb-3">Cliquez pour ouvrir l'URL de notification configurée.</p>
                <Button onClick={() => open('notification')} className="gap-2"><BellRing className="w-4 h-4"/>Tester la notification</Button>
              </TabsContent>
              <TabsContent value="test-impaye" className="mt-6">
                <p className="text-sm text-muted-foreground mb-3">Cliquez pour ouvrir l'URL d'impayé configurée.</p>
                <Button onClick={() => open('chargeback')} className="gap-2"><CircleDollarSign className="w-4 h-4"/>Gérer l'impayé</Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </section>

      <footer className="border-t border-white/40 bg-white/30">
        <div className="max-w-6xl mx-auto px-4 py-6 text-sm flex flex-col md:flex-row items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} NEKSS-PAY · Micropaiement</span>
          <div className="flex items-center gap-3">
            <a className="underline" href={urls.home} target="_blank" rel="noreferrer">Accueil</a>
            <a className="underline" href={urls.purchase} target="_blank" rel="noreferrer">Achat</a>
            <a className="underline" href={urls.access} target="_blank" rel="noreferrer">Accès</a>
            <a className="underline" href={urls.error} target="_blank" rel="noreferrer">Erreur</a>
            <a className="underline" href={urls.notification} target="_blank" rel="noreferrer">Notification</a>
            <a className="underline" href={urls.chargeback} target="_blank" rel="noreferrer">Impayé</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
