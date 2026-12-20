---
id: "calc2-npc-lp-07-q34"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 34
question_label: "B14"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q34.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The symbol e in the translation vector (e, e) is read as the eccentricity of the hyperbola, which is the standard meaning for a conic. With this reading e = 5/3."
---

## Problem

Diberikan suatu irisan kerucut. Tentukan persamaan irisan kerucut baru yang terbentuk setelah diterapkan transformasi (translasi atau rotasi) yang diberikan, kemudian identifikasi unsur-unsur pentingnya (fokus, verteks, direktriks/asimtot bila relevan) pada sistem koordinat baru.

14. Diberikan hiperbola $16x^{2} - 9y^{2} - 64x - 18y - 89 = 0$. Tentukan persamaan hiperbola baru setelah ditranslasi sejauh $(e, e)$, kemudian identifikasi titik pusat, verteks, fokus, dan persamaan asimtot pada sistem koordinat baru tersebut.

## Hint

Complete the squares to find the center, then compute the eccentricity $e = \frac{c}{a}$. A translation by $(e,e)$ replaces $(x,y)$ by $(x-e, y-e)$.

## Solution

Complete the squares:

$$16x^{2} - 9y^{2} - 64x - 18y - 89 = 16(x-2)^{2} - 9(y+1)^{2} - 144 = 0,$$

that is

$$\frac{(x-2)^{2}}{9} - \frac{(y+1)^{2}}{16} = 1.$$

The center is $(2,-1)$ with $a = 3$, $b = 4$ and $c = 5$, so the eccentricity is $e = \frac{c}{a} = \frac{5}{3}$.

Translating by $\left(\frac{5}{3}, \frac{5}{3}\right)$ gives

$$\frac{\left(x - \frac{11}{3}\right)^{2}}{9} - \frac{\left(y - \frac{2}{3}\right)^{2}}{16} = 1.$$

For the translated hyperbola:

- Center: $\left(\frac{11}{3}, \frac{2}{3}\right)$
- Vertices: $\left(\frac{20}{3}, \frac{2}{3}\right)$ and $\left(\frac{2}{3}, \frac{2}{3}\right)$
- Foci: $\left(\frac{26}{3}, \frac{2}{3}\right)$ and $\left(-\frac{4}{3}, \frac{2}{3}\right)$
- Asymptotes: $y - \frac{2}{3} = \pm\frac{4}{3}\left(x - \frac{11}{3}\right)$
