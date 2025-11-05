import React, { useState } from "react";
import "./index.css";

export default function App() {
  const [submitted, setSubmitted] = useState(false);
  const FORMSPREE_ENDPOINT = "https://formspree.io/f/your-id"; // TODO replace
  const WHATSAPP_LINK = "https://wa.me/31XXXXXXXXX"; // TODO replace

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* Header */}
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-emerald-800/10 border border-emerald-800/20 grid place-items-center">
            <span className="text-emerald-900 font-bold">K</span>
          </div>
          <div>
            <h1 className="font-semibold tracking-tight">KnitFix</h1>
            <p className="text-xs text-neutral-500">Repair · Rewear · ReLove</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <a href={WHATSAPP_LINK} className="inline-flex items-center gap-2 rounded-2xl px-3 py-2 text-sm border border-emerald-700 text-emerald-800 hover:bg-white">
            WhatsApp
          </a>
          <a href="#request" className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm bg-emerald-700 text-white shadow hover:bg-emerald-800 transition">
            Start a request
          </a>
        </div>
      </header>

      {/* Hero + Form */}
      <section className="max-w-6xl mx-auto px-6 pt-2 pb-10 grid md:grid-cols-2 gap-10 items-start">
        <div>
          <h2 className="text-3xl md:text-5xl font-semibold leading-tight">
            Amsterdam knitwear repair with pickup & delivery
          </h2>
          <p className="mt-4 text-neutral-600">
            Small moth holes, snags, unravelled cuffs, re-blocking—KnitFix mends your favourite knitwear so you can love it longer. We’re piloting in Amsterdam. Leave your details to request a repair and help us gauge demand.
          </p>
          <ul className="mt-6 space-y-2 text-neutral-700">
            <li>• Free pickup in Bos en Lommer & nearby</li>
            <li>• Fair pricing: small fixes from €10</li>
            <li>• Typical turnaround: 5–7 days</li>
          </ul>
          <div className="mt-6 flex gap-3">
            <a href="#request" className="rounded-2xl px-4 py-2 bg-emerald-700 text-white text-sm shadow hover:bg-emerald-800 transition">Request a repair</a>
            <a href="#how" className="rounded-2xl px-4 py-2 border border-neutral-300 text-sm hover:bg-white">How it works</a>
          </div>
          <p className="mt-3 text-xs text-neutral-500">UNIQLO-inspired craftsmanship · Circular fashion</p>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-neutral-200 p-6">
          {!submitted ? (
            <form
              id="request"
              className="space-y-4"
              action={FORMSPREE_ENDPOINT}
              method="POST"
              onSubmit={(e) => {
                e.preventDefault(); // remove this line once Formspree endpoint is real
                setSubmitted(true);
              }}
              encType="multipart/form-data"
            >
              <h3 className="text-xl font-semibold">Repair request / waitlist</h3>
              <p className="text-sm text-neutral-600">Tell us about your knit—photos help with an accurate estimate.</p>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm">Name</label>
                  <input name="name" required className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2" placeholder="Your name" />
                </div>
                <div>
                  <label className="text-sm">Email</label>
                  <input name="email" type="email" required className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2" placeholder="you@mail.com" />
                </div>
                <div>
                  <label className="text-sm">WhatsApp</label>
                  <input name="whatsapp" className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2" placeholder="+31…" />
                </div>
                <div>
                  <label className="text-sm">Postcode / Area</label>
                  <input name="postcode" required className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2" placeholder="1055, Bos en Lommer" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm">Garment type</label>
                  <select name="garment" required className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 bg-white">
                    <option value="Sweater">Sweater</option>
                    <option value="Cardigan">Cardigan</option>
                    <option value="Scarf">Scarf</option>
                    <option value="Hat">Hat</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm">Fiber</label>
                  <select name="fiber" className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 bg-white">
                    <option value="Unknown">Unknown</option>
                    <option value="Wool">Wool</option>
                    <option value="Cashmere">Cashmere</option>
                    <option value="Merino">Merino</option>
                    <option value="Cotton">Cotton</option>
                    <option value="Synthetic blend">Synthetic blend</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-sm">Issue(s)</label>
                <div className="mt-2 grid sm:grid-cols-2 gap-2 text-sm">
                  {[
                    "Small moth hole",
                    "Multiple holes",
                    "Pulled yarn / ladder",
                    "Unravelled cuff/hem",
                    "Snag or tear",
                    "Re-blocking / reshape",
                  ].map((opt) => (
                    <label key={opt} className="flex items-center gap-2 border rounded-xl px-3 py-2">
                      <input type="checkbox" name="issues" value={opt} />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm">Describe the problem</label>
                <textarea name="notes" rows={4} className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2" placeholder="e.g., Two 5mm holes near hem; cuff unravelled ~2cm" />
              </div>

              <div>
                <label className="text-sm">Upload photos (up to 5)</label>
                <input name="photos" type="file" multiple accept="image/*" className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 bg-white" />
                <p className="text-xs text-neutral-500 mt-1">Close-ups in good light help us quote accurately.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm">Preferred pickup</label>
                  <select name="pickup" className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 bg-white">
                    <option>Bike pickup (Amsterdam West)</option>
                    <option>Drop-off point (coming soon)</option>
                    <option>PostNL / mail-in</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm">Budget range</label>
                  <select name="budget" className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 bg-white">
                    <option>€10–€25</option>
                    <option>€25–€40</option>
                    <option>€40–€60</option>
                    <option>€60+</option>
                  </select>
                </div>
              </div>

              <div className="text-xs text-neutral-500 bg-neutral-50 border border-neutral-200 rounded-xl p-3">
                <p><strong>Guide pricing:</strong> Small hole €10–€15 · Multiple holes €25–€35 · Cuff/hem repair €25–€40 · Re-blocking €20–€35. Final quote after photo review.</p>
              </div>

              <label className="flex items-start gap-2 text-xs text-neutral-600">
                <input type="checkbox" name="consent" required className="mt-1" />
                I agree to be contacted by KnitFix about this request and I consent to my data being used to provide a quote. We don’t share your info with third parties.
              </label>

              <button type="submit" className="w-full rounded-2xl bg-emerald-700 text-white py-3 text-sm font-medium shadow hover:bg-emerald-800 transition">
                Send request
              </button>
              <p className="text-xs text-neutral-500">Or message us on WhatsApp: <a className="underline" href={WHATSAPP_LINK}>+31 …</a></p>
            </form>
          ) : (
            <div className="text-center py-10">
              <div className="mx-auto h-16 w-16 rounded-full bg-emerald-700/10 grid place-items-center border border-emerald-700/20">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-emerald-700"><path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.94a.75.75 0 10-1.22-.88l-3.236 4.49-1.58-1.58a.75.75 0 10-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.706-4.906Z" clipRule="evenodd" /></svg>
              </div>
              <h3 className="mt-4 text-xl font-semibold">Request received</h3>
              <p className="mt-1 text-neutral-600">Thanks! We’ll review your photos and reply with an estimate within 24 hours.</p>
              <a href="#" onClick={() => setSubmitted(false)} className="mt-6 inline-block rounded-2xl px-4 py-2 border border-neutral-300 text-sm hover:bg-white">Send another</a>
            </div>
          )}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-6">
          {[{
            title: "Book",
            body: "Fill the form or WhatsApp us with photos for a quick estimate.",
          },{
            title: "Pickup & mend",
            body: "We pick up locally (or you post), then mend with invisible or visible darning—your choice.",
          },{
            title: "Deliver",
            body: "We return your knit steamed, blocked, and ready to wear.",
          }].map((s, i) => (
            <div key={i} className="bg-white border border-neutral-200 rounded-3xl p-6 shadow-sm">
              <div className="text-sm text-neutral-500">Step {i+1}</div>
              <h4 className="text-lg font-semibold mt-1">{s.title}</h4>
              <p className="text-neutral-600 mt-2">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 pb-12">
        <div className="bg-white border border-neutral-200 rounded-3xl p-6 md:p-8 shadow-sm">
          <h3 className="text-xl font-semibold">Transparent pricing</h3>
          <div className="mt-4 grid md:grid-cols-4 gap-4 text-sm">
            {[{
              title: "Small hole (≤8mm)", price: "€10–€15", note: "Per hole, photo quote"
            },{
              title: "Multiple holes", price: "€25–€35", note: "Bundle pricing"
            },{
              title: "Cuff / hem unravel", price: "€25–€40", note: "Per cuff/hem"
            },{
              title: "Re-blocking / reshape", price: "€20–€35", note: "Light reshape"
            }].map((p, i) => (
              <div key={i} className="rounded-2xl border border-neutral-200 p-4">
                <p className="font-medium">{p.title}</p>
                <p className="text-emerald-700 font-semibold mt-1">{p.price}</p>
                <p className="text-neutral-500 text-xs mt-1">{p.note}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-neutral-500 mt-3">All quotes confirmed after photo review. Cashmere & complex knits may require yarn matching (we’ll confirm any extra cost first).</p>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="max-w-6xl mx-auto px-6 pb-12">
        <div className="bg-white border border-neutral-200 rounded-3xl p-6 md:p-8 shadow-sm">
          <h3 className="text-xl font-semibold">What people say</h3>
          <div className="mt-4 grid md:grid-cols-3 gap-4 text-sm text-neutral-700">
            {[`“Invisible mend on my favourite cashmere—can’t even find the hole anymore.”`, `“Super easy pickup, and the cuffs look new again.”`, `“Loved the visible darning option—now it looks like a design detail.”`].map((q, i) => (
              <div key={i} className="rounded-2xl border border-neutral-200 p-4">{q}</div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="bg-white border border-neutral-200 rounded-3xl p-6 md:p-8 shadow-sm">
          <h3 className="text-xl font-semibold">FAQ</h3>
          <div className="mt-4 grid md:grid-cols-2 gap-6 text-sm text-neutral-700">
            <div>
              <p className="font-medium">What areas do you cover?</p>
              <p>Amsterdam West to start (Bos en Lommer, De Baarsjes, Westerpark). Mail-in from anywhere in NL coming soon.</p>
            </div>
            <div>
              <p className="font-medium">How much does it cost?</p>
              <p>Small holes €10–€15, multiple holes €25–€35, cuffs/hems €25–€40, re-blocking €20–€35. Final quote after photo review.</p>
            </div>
            <div>
              <p className="font-medium">Do you repair cashmere?</p>
              <p>Yes. We’ll match yarn & stitches as closely as possible for an invisible mend—or do visible mending on request.</p>
            </div>
            <div>
              <p className="font-medium">Turnaround time?</p>
              <p>Usually 5–7 days depending on complexity and yarn matching.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="privacy" className="px-6 py-10 border-t border-neutral-200 bg-white">
        <div className="max-w-6xl mx-auto text-sm text-neutral-500">
          <p>KnitFix — Amsterdam knitwear repair & upcycling. © {new Date().getFullYear()}</p>
          <p className="mt-1">By submitting the form you consent to be contacted. No spam, ever.</p>
          <p className="mt-1">Contact: <a className="underline" href={WHATSAPP_LINK}>WhatsApp</a> · <a className="underline" href="mailto:hello@knitfix.nl">hello@knitfix.nl</a></p>
        </div>
      </footer>
    </div>
  );
}
