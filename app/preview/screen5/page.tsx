"use client";

import { useState } from "react";

const t = {
  mimosa:   "#F0C05A",
  golden:   "#C49A2E",
  espresso: "#2C1F14",
  mahogany: "#5C3D2E",
  cream:    "#F5EDD8",
  ghost:    "#FDF3D6",
  white:    "#FAFAF8",
  peach:    "#E8A898",
};

const dogs = [
  { id: "dog_1", name: "Luna" },
  { id: "dog_2", name: "Biscuit" },
  { id: "dog_3", name: "Max" },
];

const BASE_PRICE_PER_DOG = 60;

function Toggle({ on, onChange }: { on: boolean; onChange: () => void }) {
  return (
    <div
      onClick={onChange}
      style={{
        width: 44,
        height: 26,
        borderRadius: 13,
        background: on ? t.mimosa : "rgba(44,31,20,0.12)",
        position: "relative",
        cursor: "pointer",
        transition: "background 0.22s ease",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: 20,
          height: 20,
          borderRadius: "50%",
          background: on ? t.espresso : "rgba(44,31,20,0.35)",
          position: "absolute",
          top: 3,
          left: on ? 21 : 3,
          transition: "left 0.22s ease, background 0.22s ease",
          boxShadow: on ? "0 1px 4px rgba(44,31,20,0.25)" : "none",
        }}
      />
    </div>
  );
}

function UpsellRow({ label, sublabel, price, enabled, onToggle, accent }: {
  label: string;
  sublabel?: string;
  price: number;
  enabled: boolean;
  onToggle: () => void;
  accent?: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "14px 0",
        borderBottom: `1px solid ${t.ghost}`,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <div style={{
          fontSize: 15,
          fontFamily: "Georgia, serif",
          color: enabled ? t.espresso : "rgba(44,31,20,0.45)",
          fontWeight: enabled ? 600 : 400,
          transition: "color 0.18s",
        }}>
          {label}
        </div>
        {sublabel && (
          <div style={{
            fontSize: 11,
            fontFamily: "monospace",
            color: "rgba(44,31,20,0.4)",
            letterSpacing: "0.04em",
          }}>
            {sublabel}
          </div>
        )}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{
          fontSize: 13,
          fontFamily: "monospace",
          color: enabled ? (accent || t.golden) : "rgba(44,31,20,0.3)",
          fontWeight: 600,
          transition: "color 0.18s",
        }}>
          +${price}
        </span>
        <Toggle on={enabled} onChange={onToggle} />
      </div>
    </div>
  );
}

export default function Screen5() {
  const [pickup, setPickup] = useState(false);
  const [dropoff, setDropoff] = useState(false);
  const [baths, setBaths] = useState<Record<string, boolean>>({ dog_1: false, dog_2: false, dog_3: false });

  const toggleBath = (id: string) =>
    setBaths((prev) => ({ ...prev, [id]: !prev[id] }));

  const bathTotal = Object.values(baths).filter(Boolean).length * 20;
  const pickupTotal = pickup ? 25 : 0;
  const dropoffTotal = dropoff ? 25 : 0;
  const dogBaseTotal = dogs.length * BASE_PRICE_PER_DOG;
  const grandTotal = dogBaseTotal + bathTotal + pickupTotal + dropoffTotal;
  const upsellTotal = bathTotal + pickupTotal + dropoffTotal;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#1a1310",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Georgia, serif",
      padding: "40px 20px",
    }}>
      {/* Phone frame */}
      <div style={{
        width: 390,
        minHeight: 812,
        borderRadius: 44,
        background: t.white,
        boxShadow: "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(240,192,90,0.12)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}>

        {/* Status bar */}
        <div style={{
          height: 44,
          background: t.espresso,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 24px",
        }}>
          <span style={{ fontSize: 12, fontFamily: "monospace", color: t.white, opacity: 0.7 }}>9:41</span>
          <span style={{ fontSize: 11, fontFamily: "monospace", color: t.mimosa, letterSpacing: "0.08em" }}>THE PUP PAD</span>
          <span style={{ fontSize: 12, fontFamily: "monospace", color: t.white, opacity: 0.7 }}>●●●</span>
        </div>

        {/* Progress bar */}
        <div style={{ height: 3, background: t.ghost, position: "relative" }}>
          <div style={{
            position: "absolute", left: 0, top: 0,
            width: "71.4%",
            height: "100%",
            background: t.mimosa,
            borderRadius: "0 2px 2px 0",
          }} />
        </div>

        {/* Step label */}
        <div style={{
          padding: "10px 24px 0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
          <span style={{
            fontSize: 10,
            fontFamily: "monospace",
            color: "rgba(44,31,20,0.35)",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}>Step 5 of 7</span>
          <span style={{
            fontSize: 10,
            fontFamily: "monospace",
            color: "rgba(44,31,20,0.35)",
            letterSpacing: "0.1em",
          }}>Upsells</span>
        </div>

        {/* Main content */}
        <div style={{ flex: 1, padding: "24px 24px 0", overflowY: "auto" }}>

          {/* Heading */}
          <div style={{ marginBottom: 28 }}>
            <h1 style={{
              fontSize: 26,
              fontFamily: "Georgia, serif",
              color: t.espresso,
              fontWeight: 700,
              margin: 0,
              lineHeight: 1.2,
            }}>
              Add-ons
            </h1>
            <p style={{
              fontSize: 13,
              fontFamily: "monospace",
              color: "rgba(44,31,20,0.45)",
              margin: "6px 0 0",
              letterSpacing: "0.02em",
            }}>
              {dogs.length} dogs · Boarding
            </p>
          </div>

          {/* Per-booking section */}
          <div style={{ marginBottom: 28 }}>
            <div style={{
              fontSize: 11,
              fontFamily: "monospace",
              letterSpacing: "0.15em",
              color: t.mahogany,
              opacity: 0.7,
              textTransform: "uppercase",
              marginBottom: 4,
            }}>
              Per Booking
            </div>

            <UpsellRow
              label="Pickup"
              sublabel="We come to you"
              price={25}
              enabled={pickup}
              onToggle={() => setPickup(p => !p)}
            />
            <UpsellRow
              label="Dropoff"
              sublabel="We bring them home"
              price={25}
              enabled={dropoff}
              onToggle={() => setDropoff(p => !p)}
            />
          </div>

          {/* Per-dog section */}
          <div style={{ marginBottom: 24 }}>
            <div style={{
              fontSize: 11,
              fontFamily: "monospace",
              letterSpacing: "0.15em",
              color: t.mahogany,
              opacity: 0.7,
              textTransform: "uppercase",
              marginBottom: 4,
            }}>
              Bath — Per Dog
            </div>

            {dogs.map((dog, i) => (
              <UpsellRow
                key={dog.id}
                label={`${dog.name}'s Bath`}
                sublabel={i === 0 && (pickup || dropoff) ? "Includes trip charge" : undefined}
                price={20}
                enabled={baths[dog.id]}
                onToggle={() => toggleBath(dog.id)}
                accent={t.peach}
              />
            ))}
          </div>

          {/* Order summary */}
          <div style={{
            background: t.ghost,
            borderRadius: 16,
            padding: "16px 18px",
            marginBottom: 24,
          }}>
            <div style={{
              fontSize: 11,
              fontFamily: "monospace",
              letterSpacing: "0.15em",
              color: t.mahogany,
              opacity: 0.7,
              textTransform: "uppercase",
              marginBottom: 12,
            }}>
              Order Summary
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: 13, fontFamily: "monospace", color: "rgba(44,31,20,0.55)" }}>
                  Boarding × {dogs.length}
                </span>
                <span style={{ fontSize: 13, fontFamily: "monospace", color: t.espresso }}>
                  ${dogBaseTotal}
                </span>
              </div>

              {pickup && (
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 13, fontFamily: "monospace", color: "rgba(44,31,20,0.55)" }}>Pickup</span>
                  <span style={{ fontSize: 13, fontFamily: "monospace", color: t.espresso }}>$25</span>
                </div>
              )}

              {dropoff && (
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 13, fontFamily: "monospace", color: "rgba(44,31,20,0.55)" }}>Dropoff</span>
                  <span style={{ fontSize: 13, fontFamily: "monospace", color: t.espresso }}>$25</span>
                </div>
              )}

              {dogs.map(dog => baths[dog.id] && (
                <div key={dog.id} style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 13, fontFamily: "monospace", color: "rgba(44,31,20,0.55)" }}>
                    {dog.name}&apos;s Bath
                  </span>
                  <span style={{ fontSize: 13, fontFamily: "monospace", color: t.espresso }}>$20</span>
                </div>
              ))}

              <div style={{ height: 1, background: "rgba(44,31,20,0.1)", margin: "4px 0" }} />

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{
                  fontSize: 14,
                  fontFamily: "Georgia, serif",
                  color: t.espresso,
                  fontWeight: 700,
                }}>Total</span>
                <span style={{
                  fontSize: 18,
                  fontFamily: "Georgia, serif",
                  color: t.espresso,
                  fontWeight: 700,
                }}>
                  ${grandTotal}
                  {upsellTotal > 0 && (
                    <span style={{
                      fontSize: 11,
                      fontFamily: "monospace",
                      color: t.golden,
                      fontWeight: 400,
                      marginLeft: 6,
                    }}>
                      +${upsellTotal} add-ons
                    </span>
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div style={{ padding: "0 24px 36px" }}>
          <button
            style={{
              width: "100%",
              height: 52,
              borderRadius: 12,
              background: t.mimosa,
              color: t.espresso,
              fontSize: 15,
              fontFamily: "Georgia, serif",
              fontWeight: 700,
              border: "none",
              cursor: "pointer",
              boxShadow: "0 4px 16px rgba(240,192,90,0.35)",
              letterSpacing: "0.02em",
            }}
          >
            Continue to Checkout →
          </button>
        </div>

      </div>
    </div>
  );
}
