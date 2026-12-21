---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q59"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.16 (Age-Specific Population Growth)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1016"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 696 / book p. 682)"
rubric_files: []
---

## Problem

Show that the net reproduction rate $R$, defined by (17), can be interpreted as the average number of daughters born to a single female during her expected lifetime.

## Hint

A newborn female reaches age class $i$ only if she survives the first $i-1$ classes, which happens with probability $b_1b_2\cdots b_{i-1}$.

## Solution

Each $a_i$ is the average number of daughters born to a female while she is in the $i$th age class, and $b_j$ is the fraction of females in class $j$ that survive into class $j+1$.

A single female in the first class (a newborn) survives to class $i$ with probability $b_1b_2\cdots b_{i-1}$ (she must pass through all the preceding classes). Conditioned on reaching class $i$, she produces on average $a_i$ daughters there. So her expected number of daughters in class $i$ is $a_i b_1b_2\cdots b_{i-1}$, and summing over all $i$ gives her expected total number of daughters during her lifetime:
$$R=a_1+a_2b_1+a_3b_1b_2+\cdots+a_nb_1b_2\cdots b_{n-1}.$$
