---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.17 (Harvesting of Animal Populations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1017"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 704 / book p. 690)"
rubric_files: []
has_diagram: false
---

## Problem

If only the $I$th class of an animal population is to be periodically harvested $(I = 1, 2, \ldots, n)$, find the corresponding harvesting fraction $h_I$.

## Hint

Set $h_I = h$ and all other $h_i = 0$ in Equation (4). Group the terms of the net reproduction rate into those before class $I$ and those from class $I$ onward.

## Solution

Let
$$R = a_1 + a_2b_1 + \cdots + a_nb_1b_2\cdots b_{n-1}$$
be the net reproduction rate and define
$$R_I = a_I b_1\cdots b_{I-1} + a_{I+1}b_1\cdots b_I + \cdots + a_n b_1\cdots b_{n-1}.$$

With $h_I = h$ and all other harvesting fractions zero, Equation (4) becomes
$$\underbrace{a_1 + a_2b_1 + \cdots + a_{I-1}b_1\cdots b_{I-2}}_{R - R_I} + (1-h)\underbrace{\left[ a_I b_1\cdots b_{I-1} + \cdots + a_n b_1\cdots b_{n-1} \right]}_{R_I} = 1.$$
Hence
$$R - hR_I = 1, \qquad h = \frac{R-1}{R_I}.$$

So the harvesting fraction is
$$h_I = \frac{a_1 + a_2b_1 + \cdots + a_nb_1\cdots b_{n-1} - 1}{a_I b_1\cdots b_{I-1} + a_{I+1}b_1\cdots b_I + \cdots + a_nb_1\cdots b_{n-1}}.$$
For $I = 1$ this reduces to $h_1 = 1 - 1/R$, the youngest-class case. The value is admissible only when $0 \le h_I \le 1$.
