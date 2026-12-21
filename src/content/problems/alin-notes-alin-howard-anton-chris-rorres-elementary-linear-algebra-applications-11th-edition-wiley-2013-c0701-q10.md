---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.18 (A Least Squares Model for Human Hearing)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1018"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 710 / book p. 696)"
rubric_files: []
has_diagram: false
---

## Problem

Find the trigonometric polynomial of order 4 that is the least squares approximation to the function $f(t) = t^2$ over the interval $[0, T]$.

## Hint

Apply Theorem 10.18.2 with $f(t) = t^2$: $a_k = \frac{2}{T}\int_0^T t^2\cos\frac{2k\pi t}{T}\,dt$ and $b_k = \frac{2}{T}\int_0^T t^2\sin\frac{2k\pi t}{T}\,dt$. Integrate by parts twice.

## Solution

By Theorem 10.18.2,
$$a_k = \frac{2}{T}\int_0^T t^2\cos\frac{2k\pi t}{T}\,dt = \frac{T^2}{\pi^2k^2} \quad (k \ge 1), \qquad a_0 = \frac{2}{T}\int_0^T t^2\,dt = \frac{2T^2}{3},$$
$$b_k = \frac{2}{T}\int_0^T t^2\sin\frac{2k\pi t}{T}\,dt = -\frac{T^2}{\pi k} \quad (k \ge 1).$$
The least squares polynomial of order 4 is
$$g(t) = \frac{T^2}{3} + \frac{T^2}{\pi^2}\left( \cos\frac{2\pi t}{T} + \frac{1}{2^2}\cos\frac{4\pi t}{T} + \frac{1}{3^2}\cos\frac{6\pi t}{T} + \frac{1}{4^2}\cos\frac{8\pi t}{T} \right) - \frac{T^2}{\pi}\left( \sin\frac{2\pi t}{T} + \frac{1}{2}\sin\frac{4\pi t}{T} + \frac{1}{3}\sin\frac{6\pi t}{T} + \frac{1}{4}\sin\frac{8\pi t}{T} \right).$$
