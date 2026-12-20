---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q347"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 41
question_label: "41"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 346)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that both $f$ and $g$ have inverses and that $h(x) = (f \circ g)(x) = f(g(x))$. Show that $h$ has an inverse given by $h^{-1} = g^{-1} \circ f^{-1}$.

## Hint

Check both compositions: apply $h$ and then $g^{-1} \circ f^{-1}$, and the reverse, using $f^{-1}(f(u)) = u$ and $g^{-1}(g(u)) = u$.

## Solution

Let $k = g^{-1} \circ f^{-1}$, that is, $k(x) = g^{-1}(f^{-1}(x))$, on the domain where the expression is defined.

First,
$$h(k(x)) = f\left(g\left(g^{-1}\left(f^{-1}(x)\right)\right)\right) = f\left(f^{-1}(x)\right) = x,$$
using $g(g^{-1}(u)) = u$ and then $f(f^{-1}(u)) = u$.

Second,
$$k(h(x)) = g^{-1}\left(f^{-1}\left(f\left(g(x)\right)\right)\right) = g^{-1}\left(g(x)\right) = x,$$
using $f^{-1}(f(u)) = u$ and then $g^{-1}(g(u)) = u$.

A function with a two-sided inverse is one-to-one and onto its range, so $h$ has an inverse, and from the two identities above
$$\boxed{h^{-1} = g^{-1} \circ f^{-1}}$$
