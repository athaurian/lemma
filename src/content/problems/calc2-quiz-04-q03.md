---
id: "calc2-quiz-04-q03"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Kuis 4 Kalkulus 2 - Irisan Kerucut (Paket A dan B)"
paper_slug: "calc2-quiz-04"
question_number: 3
question_label: "A-3"
points: 35
language: "id"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
verification_script: null
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 4 Paket A.pdf (p. 3)"
rubric_files:
  - "npc-guide/semester-2/Kalku2/Kuis/Solusi Kuis 4 Paket A.pdf (p. 3)"
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: no question paper exists, so the problem statement was recovered from the official solution sheet."
  - "Academic year and term are not printed on the sheet, which is dated 13 Maret 2026."
  - "The rubric prints $(-2)^2 = 1$, which is arithmetically wrong. The final answer $a^2 = 16$ is correct."
---

## Problem

3. [35 poin] Diketahui sebuah hiperbola mempunyai eksentrisitas $e = 2$ dan salah satu garis direktriksnya sama dengan garis direktriks parabola $y^2 = 8x$. Tentukan persamaan hiperbola tersebut dengan asumsi pusatnya di titik asal $O(0,0)$

## Hint

Find the directrix of the parabola first. For a hyperbola centered at the origin with eccentricity $e$, the directrices are $x = \pm \frac{a}{e}$ and $c = ae$, with $c^2 = a^2 + b^2$.

## Solution

The parabola $y^2 = 8x$ has the form $y^2 = 4px$ with $4p = 8$, so $p = 2$ and its directrix is $x = -p = -2$.

The hyperbola is centered at $O(0,0)$. A directrix perpendicular to the $x$-axis means the hyperbola is horizontal, with directrices $x = \pm \frac{a}{e}$. Since one directrix is $x = -2$,

$$\frac{a}{e} = 2 \Rightarrow a = 2e = 4 \qquad a^2 = 16.$$

The focal distance is $c = ae = 4 \cdot 2 = 8$, so

$$b^2 = c^2 - a^2 = 64 - 16 = 48.$$

Therefore

$$\frac{x^2}{16} - \frac{y^2}{48} = 1.$$

Check: for this hyperbola $a = 4$ and $c = \sqrt{16+48} = 8$, so $e = \frac{c}{a} = 2$ and the directrices are $x = \pm \frac{a}{e} = \pm 2$, which includes $x = -2$.

## Rubric Notes

Official solution (from the source PDF, math in KaTeX):

Menentukan garis direktriks parabola

Parabola $y^2 = 8x$ memiliki bentuk umum $y^2 = 4px$, sehingga:

$$4p = 8 \Rightarrow p = 2.$$

Maka didapat garis direktriks parabolanya adalah

$$x = -p = -2$$

Identifikasi jenis dan orientasi hiperbola

Karena direktriksnya adalah $x = -2$ (tegak lurus sumbu-$x$), maka yang dimaksud adalah hiperbola horizontal dengan pusat $O(0,0)$. bentuk standarnya

$$\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$$

Menentukan nilai $a$, $b^2$

Persamaan direktriks hiperbola horizontal adalah $x = \pm \frac{a}{e}$, karena diketahui diketahui $e = 2$ dan salah satu direktriksnya adalah $2$. maka,

$$x^2 = \frac{a^2}{e^2} = \frac{a^2}{4} = (-2)^2 = 1 \Rightarrow a^2 = 16$$

Kemudian karena diketahui juga $e = \frac{\sqrt{a^2+b^2}}{a} = 2$, karena pasti $a^2 + b^2 > 0$, maka pastilah $a = 4$. sehingga

$$2 = e = \frac{\sqrt{a^2+b^2}}{a} = \frac{\sqrt{16+b^2}}{4} \Rightarrow b^2 = 48$$

Menulis persamaan parabola

Dengan melakukan substitusi nilai $a^2$ dan $b^2$ diatas didapat persamaan hiperbolanya adalah

$$\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$$

$$\frac{x^2}{16} - \frac{y^2}{48} = 1$$

[Verification Note: $(-2)^2 = 4$, not $1$. With $\frac{a^2}{4} = 4$ the printed conclusion $a^2 = 16$ is correct, and the final equation $\frac{x^2}{16} - \frac{y^2}{48} = 1$ has $e = 2$ and directrix $x = \pm 2$ as SymPy confirms.]