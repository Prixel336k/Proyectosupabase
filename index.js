const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://dwpfemwkjflcvksfcddx.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR3cGZlbXdramZsY3Zrc2ZjZGR4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc4NTA0NzUsImV4cCI6MjA5MzQyNjQ3NX0.tdjyt3BKW9Yun1pRbvjOUOfF3PkrQ6bIHVusMOeWqGk'
const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {
  const { data, error } = await supabase
    .from('Estudiantes')
    .select('*')

  if (error) {
    console.log('Error:', error)
  } else {
    console.log('Datos:', data)
  }
}

obtenerEstudiantes()