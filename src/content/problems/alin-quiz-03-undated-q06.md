---
id: 'alin-quiz-03-undated-q06'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 6
question_label: '6'
points: 1
language: "id"
topics:
  - 'vector-spaces'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$S_3 = \{(a,b,ab) \mid a,b \in R\}$'
  - key: 'b'
    text: '$S_1 = \{(a,b,2+b) \mid a,b \in R\}$'
  - key: 'c'
    text: '$S_2 = \{(0,a,a) \mid a \in R\}$'
  - key: 'd'
    text: '$S_5 = \{(a,2b,2c) \mid a,b,c \in R\}$'
  - key: 'e'
    text: '$S_4 = \{(a,-a,a+b) \mid a,b \in R\}$'
correct_choice:
  - 'a'
  - 'b'
verification: "self-derived"
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 3)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Two options (a and b) are genuinely not subspaces, and both are recorded in correct_choice.'
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

Himpunan berikut ini yang bukan merupakan subruang ruang vektor dengan operasi jumlahan dan perkalian vektor standar di $R^3$ adalah...

a. $S_3 = \{(a,b,ab) \mid a,b \in R\}$

b. $S_1 = \{(a,b,2+b) \mid a,b \in R\}$

c. $S_2 = \{(0,a,a) \mid a \in R\}$

d. $S_5 = \{(a,2b,2c) \mid a,b,c \in R\}$

e. $S_4 = \{(a,-a,a+b) \mid a,b \in R\}$

## Hint

Test closure under addition and scalar multiplication. A subspace must also contain the zero vector.

## Solution

$S_3$ fails closure: $(1,0,0) + (0,1,0) = (1,1,1)$, but for a sum of two elements $(a_1,b_1,a_1b_1) + (a_2,b_2,a_2b_2)$ the third coordinate would need to equal $(a_1+a_2)(b_1+b_2)$, which is not $a_1b_1 + a_2b_2$ in general, and $(1,0,0) + (1,0,0) = (2,0,0)$ is not of the form $(a,b,ab)$ at all. Scalar multiplication also fails: $2(1,0,0) = (2,0,0)$ would require $ab = 0 \neq 2$. $S_1$ is not a subspace either: $(0,0,2) \in S_1$ but $2(0,0,2) = (0,0,4) \notin S_1$, since every element of $S_1$ has third coordinate $y+2$ when the second is $y$. The remaining sets are subspaces: $S_2 = \operatorname{span}\{(0,1,1)\}$, $S_5 = R^3$, and $S_4 = \operatorname{span}\{(1,-1,1),(0,0,1)\}$. So both a and b are correct.
