---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q255"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.1, Problem Set 6.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps61"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q255.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 339)"
rubric_files: []
has_diagram: false
---
## Problem

In Problems 3–14, find the indicated derivative (see Examples 1 and 2). Assume in each case that $x$ is restricted so that $\ln$ is defined.

$\frac{dz}{dx}$ if $z = x^2 \ln x^2 + (\ln x)^3$

## Hint

Simplify $\ln x^2 = 2\ln x$ first, then use the product rule and the chain rule.

## Solution

Since $\ln x^2 = 2\ln x$,
$$z = 2x^2\ln x + (\ln x)^3.$$

Differentiate term by term:
$$\frac{d}{dx}\left(2x^2\ln x\right) = 4x\ln x + 2x^2 \cdot \frac{1}{x} = 4x\ln x + 2x,$$
$$\frac{d}{dx}(\ln x)^3 = 3(\ln x)^2 \cdot \frac{1}{x} = \frac{3(\ln x)^2}{x}.$$

Hence
$$\frac{dz}{dx} = 4x\ln x + 2x + \frac{3(\ln x)^2}{x}.$$

$$\boxed{\frac{dz}{dx} = 4x\ln x + 2x + \frac{3(\ln x)^2}{x}}$$
