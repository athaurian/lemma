---
id: 'alin-quiz-03-undated-q13'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 13
question_label: '13'
points: 1
language: "id"
topics:
  - 'vector-spaces'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: '$Q = \{A \mid a+b+c+d = 0\}$'
  - key: 'b'
    text: '$Q = \{A \mid a+b = 1\}$'
  - key: 'c'
    text: '$Q = \{A \mid b = 0\}$'
  - key: 'd'
    text: '$Q = \{A \mid a = c-d,\ b = 2c\}$'
correct_choice: 'b'
verification: 'self-derived'
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 7)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

$P$ adalah ruang vektor terdiri atas semua matriks $2 \times 2$ yang bentuk umumnya adalah:

$$A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$$

Subhimpunan dari $P$ yang **bukan** merupakan subruang adalah:

a. $Q = \{A \mid a+b+c+d = 0\}$

b. $Q = \{A \mid a+b = 1\}$

c. $Q = \{A \mid b = 0\}$

d. $Q = \{A \mid a = c-d,\ b = 2c\}$

## Hint

Every subspace must contain the zero matrix. Check that condition first.

## Solution

Option b is not a subspace: the zero matrix has $a+b = 0 \neq 1$, so $Q$ does not even contain the zero matrix, and it is not closed under addition or scalar multiplication. The other sets are solution sets of homogeneous linear equations in $a,b,c,d$, hence subspaces. Option a is the kernel of $a+b+c+d$, option c is the kernel of $b$, and option d is the kernel of the two equations $a-c+d = 0$ and $b-2c = 0$.
