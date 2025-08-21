const express = require('express');
const port = 3000;
const connection = require('./config/connection');
const app = express();
var moment = require('moment')
app.use(express.urlencoded({ extended: true }));
var methodOverride = require('method-override')
app.use(methodOverride('_method'));

(async () => {
  app.set("view engine", "ejs");
  app.use(express.static('public'));
  const db = await connection();



app.get('/',  async (req, res) => {
    try {
      const [rows] = await db.query('SELECT * FROM users');
      // res.send(users);
      res.render('index', { users: rows, moment: moment, page: 'home'});
    } catch (error) {
      console.error('Error fetching users:', error);
      res.status(500).send('Internal Server Error');
    }
});

app.get('/user/add', (req, res) => {
  res.render('user/add', {page: 'add'});
});




app.get('/edit/:id', async (req, res) => {
  try {
    const [result] = await db.query('SELECT * FROM users WHERE id = ?', [req.params.id]);
    res.render('user/edit', { user: result[0], page: 'home' });
  } catch (error) {
    console.error('Error fetching user for edit:', error);
    res.status(500).send('Internal Server Error');
  }
  // res.render('user/edit');
});

app.post('/user/add', async (req, res) => {
  const { firstName, lastName, email, telephone, age, country, gender } = req.body;
  
  try {
    const [result] = await db.query(
      `INSERT INTO users (firstName, lastName, email, telephone, age, country, gender) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [firstName, lastName, email, telephone, age, country, gender]
    )
    // res.json({ message: 'User added successfully', userId: result.insertId });
    // res.render('index');
    res.redirect('/');

  } catch (error) {
      res.status(500).send('Error adding user');
  }
});


///////////*get user data*////////////////
app.get('/user/:id', async(req, res) => {
  try {
    const [user] = await db.query('SELECT * FROM users WHERE id = ?', [req.params.id]);
    // res.send(user);
    if(user.length === 0 ){
      res.status(500).send('User not found');
    }else{
      res.render('user/view', { user: user[0], moment: moment, page: 'home' });

    }
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).send('Internal Server Error');
  }
});

app.put('/edit/:id', async (req, res) => {
  try {
    const [result] = await db.query(`UPDATE users SET ? WHERE id = ?`, [req.body, req.params.id]);
    res.redirect(`/user/${req.params.id}`);
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).send('Internal Server Error');
  }
});


app.delete('/user/delete/:id', async (req, res) => {
  try {
    
    const [result] = await db.query(`DELETE FROM users WHERE id = ?`, [req.params.id]);
    res.redirect('/');
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).send('Internal Server Error');
  }
});


app.post('/search', async (req, res) => {
  const { search } = req.body; // ✅ جاي من input name="search"

  try {
    const [users] = await db.query(
      'SELECT * FROM users WHERE firstName LIKE ? OR lastName LIKE ? OR email LIKE ?',
      [`%${search}%`, `%${search}%`, `%${search}%`]
    );

    res.render('user/search', { users, moment, page: 'home' });
    // console.log(users);
  } catch (error) {
    console.error('Error searching users:', error);
    res.status(500).send('Internal Server Error');
  }
});




  app.listen(port, () => console.log(`🚀 السيرفر شغال على http://localhost:${port}`));
})();




