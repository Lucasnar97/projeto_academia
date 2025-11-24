const express = require('express')
const exphbs = require('express-handlebars')
const mysql = require('mysql')

const app = express()

const hbs = exphbs.create({
  helpers: {
    eq: function(a, b) {
      return a === b
    }
  }
})
app.engine('handlebars', hbs.engine)
app.set('view engine', 'handlebars')

app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(express.static('public'))

const conn = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'academia_db'
})

conn.connect(function(err) {
  if(err) {
    console.log(err)
  }
  console.log('Conectou ao MYSQL!')
  app.listen(3000, function() {
    console.log('Servidor rodando na porta 3000')
  })
})

app.get('/', function(req, res) {
  res.render('home')
})

app.get('/alunos', function(req, res) {
  const sql = 'SELECT * FROM alunos'
  
  conn.query(sql, function(err, results) {
    if(err) {
      console.log(err)
      return res.render('erro', { mensagem: 'Erro ao listar alunos' })
    }
    res.render('listar', { alunos: results })
  })
})

app.get('/alunos/criar', function(req, res) {
  res.render('criar')
})

app.post('/alunos/criar', function(req, res) {
  const nome = req.body.nome
  const idade = req.body.idade
  const plano = req.body.plano
  const objetivo = req.body.objetivo

  const sql = `INSERT INTO alunos (nome, idade, plano, objetivo) VALUES ('${nome}', '${idade}', '${plano}', '${objetivo}')`

  conn.query(sql, function(err) {
    if(err) {
      console.log(err)
      return res.render('erro', { mensagem: 'Erro ao cadastrar aluno' })
    }
    res.redirect('/alunos')
  })
})

app.get('/alunos/buscar', function(req, res) {
  const plano = req.query.plano

  if(!plano) {
    return res.render('buscar', { alunos: [] })
  }

  const sql = `SELECT * FROM alunos WHERE plano = '${plano}'`

  conn.query(sql, function(err, results) {
    if(err) {
      console.log(err)
      return res.render('erro', { mensagem: 'Erro ao buscar alunos' })
    }
    res.render('buscar', { alunos: results, plano: plano })
  })
})

app.get('/alunos/editar/:id', function(req, res) {
  const id = req.params.id
  const sql = `SELECT * FROM alunos WHERE id = '${id}'`

  conn.query(sql, function(err, results) {
    if(err) {
      console.log(err)
      return res.render('erro', { mensagem: 'Erro ao buscar aluno' })
    }
    if(results.length === 0) {
      return res.render('erro', { mensagem: 'Aluno não encontrado' })
    }
    res.render('editar', { aluno: results[0] })
  })
})

app.post('/alunos/editar/:id', function(req, res) {
  const id = req.params.id
  const nome = req.body.nome
  const idade = req.body.idade
  const plano = req.body.plano
  const objetivo = req.body.objetivo

  const sql = `UPDATE alunos SET nome = '${nome}', idade = '${idade}', plano = '${plano}', objetivo = '${objetivo}' WHERE id = '${id}'`

  conn.query(sql, function(err) {
    if(err) {
      console.log(err)
      return res.render('erro', { mensagem: 'Erro ao atualizar aluno' })
    }
    res.redirect('/alunos')
  })
})

app.post('/alunos/deletar/:id', function(req, res) {
  const id = req.params.id
  const sql = `DELETE FROM alunos WHERE id = '${id}'`

  conn.query(sql, function(err) {
    if(err) {
      console.log(err)
      return res.render('erro', { mensagem: 'Erro ao deletar aluno' })
    }
    res.redirect('/alunos')
  })
})
