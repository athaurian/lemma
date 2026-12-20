---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q262"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Chapter 11 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-review"
question_number: 26
question_label: "11.10 Sample Test 26"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q262.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 624 / book p. 615)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $\mathbf{r}(t) = \langle e^{2t}, e^{-t}\rangle$ find each of the following:

(a) $\lim_{t\to 0}\mathbf{r}(t)$

(b) $\lim_{h\to 0}\frac{\mathbf{r}(0+h)-\mathbf{r}(0)}{h}$

(c) $\int_0^{\ln 2}\mathbf{r}(t)\,dt$

(d) $D_t[\mathbf{r}(t)]$

(e) $D_t[\mathbf{r}(3t+10)]$

(f) $D_t[\mathbf{r}(t)\cdot\mathbf{r}'(t)]$

## Hint

All operations are componentwise. Use the chain rule for (e) and the product rule for (f).

## Solution

(a) $\lim_{t\to 0}\langle e^{2t},e^{-t}\rangle = \langle 1,1\rangle$.

(b) This is $\mathbf{r}'(0) = \langle 2,-1\rangle$.

(c) $\int_0^{\ln 2}\langle e^{2t},e^{-t}\rangle\,dt = \left\langle \frac{e^{2t}}{2},\, -e^{-t}\right\rangle_0^{\ln 2} = \left\langle \frac{3}{2},\, \frac{1}{2}\right\rangle$.

(d) $\mathbf{r}'(t) = \langle 2e^{2t}, -e^{-t}\rangle$.

(e) By the chain rule, $3\mathbf{r}'(3t+10) = \langle 6e^{6t+20},\, -3e^{-3t-10}\rangle$.

(f) $\mathbf{r}(t)\cdot\mathbf{r}'(t) = 2e^{4t}-e^{-2t}$, so $D_t[\mathbf{r}\cdot\mathbf{r}'] = 8e^{4t}+2e^{-2t}$.
