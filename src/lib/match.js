// Demo rule: 0 = high chance, 1 = possible, 2 = needs preparation
export function rankSchool(school, gpa, topik) {
  if (gpa >= school.minGpa + 3 && topik >= school.minTopik) return 0
  if (gpa >= school.minGpa && topik >= school.minTopik - 1) return 1
  return 2
}

export function matchSchools(schools, gpa, topik, limit = 6) {
  return schools
    .map((school) => ({ school, rank: rankSchool(school, gpa, topik) }))
    .sort((a, b) => a.rank - b.rank || b.school.minGpa - a.school.minGpa)
    .slice(0, limit)
}
