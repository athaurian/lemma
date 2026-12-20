---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q204"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 23
question_label: "13.9 Exercise 23"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 736)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose $X$ and $Y$ are continuous random variables with joint PDF $f(x,y)$ and suppose $U$ and $V$ are random variables that are functions of $X$ and $Y$ such that the transformation

$$X = x(U,V) \quad \text{and} \quad Y = y(U,V)$$

is one-to-one. Show that the joint PDF of $U$ and $V$ is

$$g(u,v) = f(x(u,v), y(u,v))|J(u,v)|$$

*Hint:* Let $R$ be a region in the $xy$-plane and let $S$ be its preimage. Show that $P((X,Y) \in R) = P((U,V) \in S)$ and get a double integral for each of these.

## Hint

Apply the change of variables formula to the double integral of $f(x,y)$ over $R$, with the transformation being the inverse of $(u,v) \mapsto (x(u,v), y(u,v))$.

## Solution

Let $R$ be a region in the $xy$-plane and let $S$ be its preimage in the $uv$-plane, so that $(X,Y) \in R$ exactly when $(U,V) \in S$. Hence

$$P((X,Y) \in R) = P((U,V) \in S).$$

By definition of the joint density,

$$P((X,Y) \in R) = \iint_R f(x,y)\,dx\,dy.$$

The transformation $x = x(u,v)$, $y = y(u,v)$ maps $S$ onto $R$, so the change of variables formula for double integrals gives

$$\iint_R f(x,y)\,dx\,dy = \iint_S f(x(u,v), y(u,v))\,|J(u,v)|\,du\,dv,$$

where $J(u,v) = \frac{\partial(x,y)}{\partial(u,v)}$.

The last double integral is $\iint_S g(u,v)\,du\,dv$ by the definition of $g$, so

$$P((U,V) \in S) = \iint_S g(u,v)\,du\,dv$$

for every region $S$. Comparing the two expressions for $P((X,Y) \in R) = P((U,V) \in S)$ gives

$$g(u,v) = f(x(u,v), y(u,v))\,|J(u,v)|,$$

which is the desired formula.
