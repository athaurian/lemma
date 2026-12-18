---
id: "calc1-notes-varberg-calculus-c0399-q033"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.4"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-4"
question_number: 33
question_label: "33"
points: null
language: "en"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Figure 7 geometry was reconstructed from the embedded vector drawing: upper semicircle radius r centered O, lower arc centered C with OC = r."
references:
  - kind: figure
    label: Figure 7
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 399

---

## Problem

Hippocrates of Chios (ca. 430 B.C.) showed that the two shaded regions in Figure 7 have the same area (he squared the lune). Note that $C$ is the center of the lower arc of the lune. Show Hippocrates' result (a) using calculus and (b) without calculus.

## Hint

Put the center $O$ of the upper semicircle at the origin with radius $r$, so $A=(-r,0)$ and $B=(r,0)$. The lower arc has center $C=(0,-r)$ and radius $R=r\sqrt{2}$, so the angle $ACB$ is a right angle.

## Solution

Let $AB=2r$ be the diameter of the upper semicircle and $O$ its center. The lower arc through $A$ and $B$ is centered at $C$ with $OC=r$, hence its radius is $R=\sqrt{r^2+r^2}=r\sqrt2$, and $\angle ACB=\frac{\pi}{2}$. The lune is the part of the semicircle that lies outside the lower arc, so its area is $\frac{\pi r^2}{2}-\left(\frac{\pi R^2}{4}-\frac{R^2}{2}\right) = \frac{\pi r^2}{2}-\left(\frac{\pi r^2}{2}-r^2\right) = r^2$, the area of the isosceles right triangle with hypotenuse $2r$ (base $2r$, height $r$). (a) With calculus, the upper arc is $y=\sqrt{r^2-x^2}$ and the lower arc is $y=\sqrt{2r^2-x^2}-r$, so the area is $\int_{-r}^{r}\left(\sqrt{r^2-x^2}-\sqrt{2r^2-x^2}+r\right)dx = \frac{\pi r^2}{2}-\left(r^2+\frac{\pi r^2}{2}\right)+2r^2 = r^2$. (b) Without calculus, use the circular sector formula $\frac{1}{2}R^2\theta$: the segment of the lower circle cut off by chord $AB$ is the quarter sector minus triangle $ACB$, that is $\frac{\pi R^2}{4}-\frac{R^2}{2} = \frac{\pi r^2}{2}-r^2$, and subtracting it from the upper semicircle $\frac{\pi r^2}{2}$ gives $\boxed{r^2}$, the area of the triangle with hypotenuse $AB$.
