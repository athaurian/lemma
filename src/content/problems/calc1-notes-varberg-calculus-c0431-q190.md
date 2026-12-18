---
id: "calc1-notes-varberg-calculus-c0431-q190"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 190
question_label: "Problem Set 8.4 #56"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q190.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 453)"
rubric_files: []
references: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

The Laplace transform, named after the French mathematician Pierre-Simon de Laplace (1749-1827), of a function $f(x)$ is given by $\mathcal{L}\{f(t)\}(s)=\displaystyle\int_0^{\infty}f(t)e^{-st}\,dt$. Laplace transforms are useful for solving differential equations.

(a) Show that the Laplace transform of $t^a$ is given by $\Gamma(a+1)/s^{a+1}$ and is defined for $s>0$.

(b) Show that the Laplace transform of $e^{at}$ is given by $1/(s-a)$ and is defined for $s>a$.

(c) Show that the Laplace transform of $\sin(at)$ is given by $a/(s^2+a^2)$ and is defined for $s>0$.

## Hint

(a) Substitute $u=st$. (b) $\int_0^\infty e^{(a-s)t}dt$. (c) Integrate by parts twice or use $\sin(at)=\operatorname{Im}(e^{iat})$.

## Solution

(a) With $u=st$, $dt=du/s$:

$$\int_0^{\infty}t^ae^{-st}dt=\int_0^{\infty}\left(\frac{u}{s}\right)^a e^{-u}\frac{du}{s}=\boxed{\frac{\Gamma(a+1)}{s^{a+1}}},$$

valid for $s>0$ (the integral converges because $e^{-u}$ dominates $u^a$).

(b) $$\int_0^{\infty}e^{at}e^{-st}dt=\int_0^{\infty}e^{-(s-a)t}dt=\boxed{\frac{1}{s-a}},$$

valid for $s>a$.

(c) Integrating by parts twice, or writing $\sin(at)=\operatorname{Im}(e^{iat})$:

$$\int_0^{\infty}e^{-st}\sin(at)\,dt=\operatorname{Im}\frac{1}{s-ia}=\operatorname{Im}\frac{s+ia}{s^2+a^2}=\boxed{\frac{a}{s^2+a^2}},$$

valid for $s>0$.
