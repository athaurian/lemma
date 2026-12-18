---
id: "calc1-notes-varberg-calculus-c0431-q027"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 27
question_label: "Problem Set 8.1 #27"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q027.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 434)"
rubric_files: []
references:
  - kind: figure
    label: Figure 2
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 434
also_appeared_in: []
duplicate_of: null
has_diagram: true
diagram_fallback: false
has_illegible: false
audit_notes:
  - "Figure 2 was redrawn from the vector geometry of the source page: the unit circle centered at O, A(1,0), B=(cos t, 0), C=(cos t, sin t), an inner circle of radius cos t through B, and D on the ray OC at that inner circle."
---

## Problem

For Figure 2, compute the following limits.

(a) $\displaystyle\lim_{t\to 0^+}\frac{\text{area of triangle } ABC}{\text{area of curved region } ABC}$

(b) $\displaystyle\lim_{t\to 0^+}\frac{\text{area of curved region } BCD}{\text{area of curved region } ABC}$

![Figure 2: unit circle centered at O with A(1,0), B=(cos t,0), C=(cos t,sin t) on the circle, an inner circle of radius cos t through B, D on the ray OC, and the curved region ABC shaded](/diagrams/calc1-notes-varberg-calculus-c0431-q027-fig1.svg)

## Hint

Express both areas in terms of $t$ using the geometry of the figure, then apply l'Hôpital's Rule to the resulting quotient.

## Solution

From Figure 2, $A=(1,0)$, $B=(\cos t,0)$ and $C=(\cos t,\sin t)$ on the unit circle, so $OB=\cos t$, $BC=\sin t$ and $AB=1-\cos t$. The sector $COA$ has central angle $t$.

Area of triangle $ABC$:
$$[\triangle ABC] = \frac{1}{2}\,AB\cdot BC = \frac{1}{2}\sin t\,(1-\cos t).$$

Area of curved region $ABC$ (sector $COA$ minus triangle $COB$):
$$[ABC]_{\text{curved}} = \frac{1}{2}t - \frac{1}{2}\sin t\cos t = \frac{1}{2}\left(t-\sin t\cos t\right).$$

Area of curved region $BCD$, which is triangle $COB$ minus the sector of the inner circle of radius $\cos t$ through $B$ and $D$ with central angle $t$:
$$[BCD]_{\text{curved}} = \frac{1}{2}\sin t\cos t - \frac{1}{2}t\cos^2 t.$$

For (a), the quotient is $\dfrac{\sin t\,(1-\cos t)}{t-\sin t\cos t}$. Both numerator and denominator are zero at $t=0$ and are differentiable, so l'Hôpital's Rule applies. Using the expansions $\sin t(1-\cos t)\sim \frac{t^3}{4}$ and $t-\sin t\cos t = t-\frac{1}{2}\sin 2t\sim \frac{t^3}{3}$,
$$\lim_{t\to0^+}\frac{\text{area of triangle }ABC}{\text{area of curved region }ABC} = \frac{1/4}{1/3} = \boxed{\frac{3}{4}}.$$

For (b), the quotient is $\dfrac{\sin t\cos t - t\cos^2 t}{t-\sin t\cos t}$. With $\sin t\cos t - t\cos^2 t = \frac{1}{2}\sin 2t - t\cos^2 t \sim \frac{t^3}{6}$ and the same denominator expansion,
$$\lim_{t\to0^+}\frac{\text{area of curved region }BCD}{\text{area of curved region }ABC} = \frac{1/6}{1/3} = \boxed{\frac{1}{2}}.$$
