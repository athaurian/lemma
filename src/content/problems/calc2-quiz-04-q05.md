---
id: "calc2-quiz-04-q05"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Kuis 4 Kalkulus 2 - Irisan Kerucut (Paket A dan B)"
paper_slug: "calc2-quiz-04"
question_number: 5
question_label: "B-2"
points: 35
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 4 Paket B.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 4 Paket B.pdf (p. 2)"
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no question paper exists, so the problem statement was recovered from the official solution sheet."
  - "Academic year and term are not printed on the sheet, which is dated 13 Maret 2026."
---

## Problem

2. [35 poin] Kolam berbentuk elips dengan persamaan $16x^2 + 81y^2 = 1296$ akan diberi pembatas terapung pada masing-masing latus rectum-nya (garis tali busur yang melewati fokus dan tegak lurus dengan sumbu mayor). Jika biaya per meternya adalah 1 juta rupiah, tentukan total biaya yang dibutuhkan.

## Hint

Put the ellipse in standard form to read off $a$ and $b$. Each latus rectum has length $\frac{2b^2}{a}$, with one through each focus.

## Solution

Divide both sides by $1296$:

$$16x^2 + 81y^2 = 1296 \Rightarrow \frac{x^2}{81} + \frac{y^2}{16} = 1.$$

This is an ellipse with a horizontal major axis because $a^2 = 81 > b^2 = 16$, giving $a = 9$ and $b = 4$.

The latus rectum is the chord through a focus perpendicular to the major axis, and its length is

$$l = \frac{2b^2}{a} = \frac{2 \cdot 16}{9} = \frac{32}{9} \text{ meter}.$$

Two latus recta, one through each focus, give a total barrier length of

$$L_{\text{total}} = 2l = 2 \cdot \frac{32}{9} = \frac{64}{9} \text{ meter}.$$

At 1,000,000 rupiah per meter, the total cost is

$$\text{Cost} = \frac{64}{9} \cdot 1{,}000{,}000 = \frac{64{,}000{,}000}{9} \approx 7{,}111{,}111.11 \text{ rupiah}.$$

## Rubric Notes

Official solution (from the source PDF, math in KaTeX):

Ubah ke bentuk standar

Bagi kedua ruas dengan 1296 didapat

$$\frac{x^2}{81} + \frac{y^2}{16} = 1$$

Ini adalah elips dengan sumbu mayor horizontal (karena $a^2 = 81 > b^2 = 16$)

Tentukan parameter elips

$$a^2 = 81 \Rightarrow a = 9$$

$$b^2 = 16 \Rightarrow b = 4$$

Hitung panjang setiap latus rectum

Latus rectum adalah tali busur melalui fokus yang tegak lurus sumbu mayor. Panjang setiap latus rectm:

$$l = \frac{2b^2}{a} = \frac{2 \cdot 16}{9} = \frac{32}{9} \text{ meter}$$

Hitung total panjang pembatas

Karena terdapat 2 latus rectum, satu melalui $F_1$ dan satu melalui $F_2$, sehingga total panjang pembatas adalah

$$L_{total} = 2 \cdot l = 2 \cdot \frac{32}{9} = \frac{64}{9} \text{ meter}$$

Hitung total biaya

$$Biaya = L_{total} \cdot 1{,}000{,}000 = \frac{64}{9} \cdot 1{,}000{,}000 = \frac{64{,}000{,}000}{9} = 7{,}111{,}111.11 \text{ rupiah}$$

Maka total biayanya adalah $7{,}111{,}111.11$ rupiah