---
id: "calc2-quiz-04-q06"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Kuis 4 Kalkulus 2 - Irisan Kerucut (Paket A dan B)"
paper_slug: "calc2-quiz-04"
question_number: 6
question_label: "B-3"
points: 35
language: "id"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 4 Paket B.pdf (p. 3)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 4 Paket B.pdf (p. 3)"
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no question paper exists, so the problem statement was recovered from the official solution sheet."
  - "Academic year and term are not printed on the sheet, which is dated 13 Maret 2026."
---

## Problem

3. [35 poin] Diketahui sebuah hiperbola mempunyai eksentrisitas $e = 3$ dan salah satu garis direktriksnya sama dengan garis direktriks parabola $y^2 = 4x$. Tentukan persamaan hiperbola tersebut dengan asumsi pusatnya di titik asal $O(0,0)$

## Hint

Find the directrix of the parabola first. For a hyperbola centered at the origin with eccentricity $e$, the directrices are $x = \pm \frac{a}{e}$ and $c = ae$, with $c^2 = a^2 + b^2$.

## Solution

The parabola $y^2 = 4x$ has the form $y^2 = 4px$ with $4p = 4$, so $p = 1$ and its directrix is $x = -p = -1$.

The hyperbola is centered at $O(0,0)$. A directrix perpendicular to the $x$-axis means the hyperbola is horizontal, with directrices $x = \pm \frac{a}{e}$. Since one directrix is $x = -1$,

$$\frac{a}{e} = 1 \Rightarrow a = e = 3 \qquad a^2 = 9.$$

The focal distance is $c = ae = 3 \cdot 3 = 9$, so

$$b^2 = c^2 - a^2 = 81 - 9 = 72.$$

Therefore

$$\frac{x^2}{9} - \frac{y^2}{72} = 1.$$

Check: for this hyperbola $a = 3$ and $c = \sqrt{9+72} = 9$, so $e = \frac{c}{a} = 3$ and the directrices are $x = \pm \frac{a}{e} = \pm 1$, which includes $x = -1$.

## Rubric Notes

Official solution (from the source PDF, math in KaTeX):

Menentukan garis direktriks parabola

Parabola $y^2 = 4x$ memiliki bentuk umum $y^2 = 4px$, sehingga:

$$4p = 4 \Rightarrow p = 1.$$

Maka didapat garis direktriks parabolanya adalah

$$x = -p = -1$$

Identifikasi jenis dan orientasi hiperbola

Karena direktriksnya adalah $x = -1$ (tegak lurus sumbu-$x$), maka yang dimaskud adalah hiperbola horizontal dengan pusat $O(0,0)$. bentuk standarnya

$$\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$$

Menentukan nilai $a$, $b^2$

Persamaan direktriks hiperbola horizontal adalah $x = \pm \frac{a}{e}$, karena diketahui diketahui $e = 3$ dan salah satu direktriksnya adalah $x = -1$. maka,

$$x^2 = \frac{a^2}{e^2} = \frac{a^2}{9} = (-1)^2 = 1 \Rightarrow a^2 = 9$$

Kemudian karena diketahui juga $e = \frac{\sqrt{a^2+b^2}}{a} = 3$, karena pasti $\sqrt{a^2+b^2}$, maka pastilah $a = 3$. sehingga

$$e = \frac{\sqrt{a^2+b^2}}{a} = \frac{\sqrt{9+b^2}}{3} \Rightarrow b^2 = 72$$

Menulis persamaan parabola

Dengan melakukan substitusi nilai $a^2$ dan $b^2$ diatas didapat persamaan hiperbolanya adalah

$$\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$$

$$\frac{x^2}{9} - \frac{y^2}{72} = 1$$