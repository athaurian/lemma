---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q094"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 62
question_label: "11.7 Exercise 62"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q094.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 611 / book p. 602)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider again the car of Problem 61. Suppose that the curve is icy at its worst spot ($\mu = 0$), but is banked at angle $\theta$ from the horizontal (Figure 14). Let $\mathbf{F}$ be the force exerted by the road on the car. Then, at the critical speed $v_R$, $mg = |\mathbf{F}|\cos\theta$ and $m v_R^2/R = |\mathbf{F}|\sin\theta$.

(a) Show that $v_R = \sqrt{Rg\tan\theta}$.

(b) Find $v_R$ for a curve with $R = 400$ feet and $\theta = 10^\circ$.

## Hint

Divide the second equation by the first to eliminate $|\mathbf{F}|$ and $m$.

## Solution

(a) Dividing $m v_R^2/R = |\mathbf{F}|\sin\theta$ by $mg = |\mathbf{F}|\cos\theta$ gives

$$\frac{v_R^2}{Rg} = \tan\theta \implies v_R = \sqrt{Rg\tan\theta}.$$

(b) With $R = 400$, $g = 32$ and $\theta = 10^\circ$:

$$v_R = \sqrt{400\cdot 32\cdot\tan 10^\circ} \approx \sqrt{2256.99} \approx 47.5 \text{ ft/s}.$$
