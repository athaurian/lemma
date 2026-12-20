---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q067"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 67
question_label: "12.6 Exercise 31"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q067.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 661)"
rubric_files: []
has_diagram: false
---

## Problem

31. Let $F(t)=\int_{g(t)}^{h(t)} f(u)\,du$, where $f$ is continuous and $g$ and $h$ are differentiable. Show that
$$F'(t)=f(h(t))h'(t)-f(g(t))g'(t)$$
and use this result to find $F'(\sqrt{2})$, where
$$F(t)=\int_{\sin\sqrt{2}\pi t}^{t^{2}}\sqrt{9+u^{4}}\,du$$

## Hint

Write $F(t)=G(h(t))-G(g(t))$ with $G'(u)=f(u)$, then apply the Chain Rule.

## Solution

Let $G$ be an antiderivative of $f$, so $G'=f$. Then
$$F(t)=G(h(t))-G(g(t)),$$
and by the Chain Rule
$$F'(t)=G'(h(t))h'(t)-G'(g(t))g'(t)=f(h(t))h'(t)-f(g(t))g'(t).$$
For the given $F$, $f(u)=\sqrt{9+u^{4}}$ and $h(t)=t^{2}$. Also $g(t)=\sin(\sqrt{2}\pi t)$. Then
$$h'(t)=2t,\qquad g'(t)=\sqrt{2}\pi\cos(\sqrt{2}\pi t),$$
and at $t=\sqrt{2}$,
$$h(\sqrt{2})=2,\qquad g(\sqrt{2})=\sin(2\pi)=0,\qquad h'(\sqrt{2})=2\sqrt{2},\qquad g'(\sqrt{2})=\sqrt{2}\pi.$$
Hence
$$F'(\sqrt{2})=\sqrt{9+16}\cdot 2\sqrt{2}-\sqrt{9+0}\cdot\sqrt{2}\pi=10\sqrt{2}-3\sqrt{2}\pi=\sqrt{2}(10-3\pi)\approx 0.8135.$$