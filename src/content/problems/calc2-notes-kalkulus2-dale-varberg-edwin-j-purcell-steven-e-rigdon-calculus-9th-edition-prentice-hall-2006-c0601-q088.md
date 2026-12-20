---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q088"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 56
question_label: "11.7 Exercise 56"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q088.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 611 / book p. 602)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find $\mathbf{N}$ for the ellipse

$$\mathbf{r}(t) = a\cos\omega t\,\mathbf{i} + b\sin\omega t\,\mathbf{j}.$$

## Hint

$\mathbf{N}$ is the direction of $\mathbf{a}-a_T\mathbf{T}$, with $a_T = \mathbf{v}\cdot\mathbf{a}/|\mathbf{v}|$.

## Solution

$$\mathbf{v} = -a\omega\sin\omega t\,\mathbf{i} + b\omega\cos\omega t\,\mathbf{j}, \qquad \mathbf{a} = -a\omega^2\cos\omega t\,\mathbf{i} - b\omega^2\sin\omega t\,\mathbf{j}.$$

With $D^2 = a^2\sin^2\omega t + b^2\cos^2\omega t$, we have $|\mathbf{v}| = \omega D$ and $\mathbf{v}\cdot\mathbf{a} = \omega^3(a^2-b^2)\sin\omega t\cos\omega t$, so

$$\mathbf{a}-a_T\mathbf{T} = \mathbf{a} - \frac{(\mathbf{v}\cdot\mathbf{a})}{|\mathbf{v}|^2}\mathbf{v} = -\frac{ab\omega^2}{D^2}\left(b\cos\omega t\,\mathbf{i} + a\sin\omega t\,\mathbf{j}\right).$$

Hence

$$\mathbf{N} = -\frac{b\cos\omega t\,\mathbf{i} + a\sin\omega t\,\mathbf{j}}{\sqrt{b^2\cos^2\omega t + a^2\sin^2\omega t}}.$$

For $a = b$ this reduces to $-\cos\omega t\,\mathbf{i} - \sin\omega t\,\mathbf{j}$, the inward normal of a circle.
