---
id: "calc2-quiz-04-q02"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Kuis 4 Kalkulus 2 - Irisan Kerucut (Paket A dan B)"
paper_slug: "calc2-quiz-04"
question_number: 2
question_label: "A-2"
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
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 4 Paket A.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 4 Paket A.pdf (p. 2)"
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no question paper exists, so the problem statement was recovered from the official solution sheet."
  - "Academic year and term are not printed on the sheet, which is dated 13 Maret 2026."
---

## Problem

2. [35 poin] Kolam berbentuk elips dengan persamaan $9x^2 + 49y^2 = 441$ akan diberi pembatas terapung pada masing-masing latus rectum-nya (garis tali busur yang melewati fokus dan tegak lurus dengan sumbu mayor). Jika biaya per meternya adalah 1 juta rupiah, tentukan total biaya yang dibutuhkan.

## Hint

Put the ellipse in standard form to read off $a$ and $b$. Each latus rectum has length $\frac{2b^2}{a}$, and there is one through each focus.

## Solution

Divide both sides by $441$:

$$9x^2 + 49y^2 = 441 \Rightarrow \frac{x^2}{49} + \frac{y^2}{9} = 1.$$

This is an ellipse with a horizontal major axis because $a^2 = 49 > b^2 = 9$, so $a = 7$ and $b = 3$.

The latus rectum is the chord through a focus perpendicular to the major axis, and its length is

$$l = \frac{2b^2}{a} = \frac{2 \cdot 9}{7} = \frac{18}{7} \text{ meter}.$$

There are two latus recta, one through each focus, so the total length of the floating barrier is

$$L_{\text{total}} = 2l = 2 \cdot \frac{18}{7} = \frac{36}{7} \text{ meter}.$$

At 1,000,000 rupiah per meter, the total cost is

$$\text{Cost} = \frac{36}{7} \cdot 1{,}000{,}000 = \frac{36{,}000{,}000}{7} \approx 5{,}142{,}857.14 \text{ rupiah}.$$

## Rubric Notes

Official solution (from the source PDF, math in KaTeX):

Ubah ke bentuk standar

Bagi kedua ruas dengan 441 didapat

$$\frac{x^2}{49} + \frac{y^2}{9} = 1$$

Ini adalah elips dengan sumbu mayor horizontal (karena $a^2 = 49 > b^2 = 9$)

Tentukan parameter elips

$$a^2 = 49 \Rightarrow a = 7$$

$$b^2 = 9 \Rightarrow b = 3$$

Hitung panjang setiap latus rectum

Latus rectum adalah tali busur melalui fokus yang tegak lurus sumbu mayor. Panjang setiap latus rectm:

$$l = \frac{2b^2}{a} = \frac{2 \cdot 9}{7} = \frac{18}{7} \text{ meter}$$

Hitung total panjang pembatas

Karena terdapat 2 latus rectum, satu melalui $F_1$ dan satu melalui $F_2$, sehingga total panjang pembatas adalah

$$L_{total} = 2 \cdot l = 2 \cdot \frac{18}{7} = \frac{36}{7} \text{ meter}$$

Hitung total biaya

$$Biaya = L_{total} \cdot 1{,}000{,}000 = \frac{36}{7} \cdot 1{,}000{,}000 = \frac{36{,}000{,}000}{7} = 5{,}142{,}857.14 \text{ rupiah}$$

Maka total biayanya adalah $5{,}142{,}857.14$ rupiah