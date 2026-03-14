import './styles/main.css'

document.getElementById('register-form').addEventListener('submit', function (e) {
  e.preventDefault()
  const password = document.getElementById('password').value
  const confirm = document.getElementById('password-confirm').value
  if (password !== confirm) {
    alert('パスワードが一致しません。もう一度ご確認ください。')
    return
  }
  alert('登録フォームの送信（プロトタイプのため実際の送信は行いません）')
})
