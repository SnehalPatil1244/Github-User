const cl = console.log;

const userform = document.getElementById('userform')
const findUsercontrol = document.getElementById('findUser')
const Searchbtn = document.getElementById('Searchbtn')
const userContainer = document.getElementById('userContainer')


let base_url = `https://api.github.com/users`

const makeApiCall = async (api_url, method_name, msg_body) => {
    msg_body = msg_body ? JSON.stringify(msg_body) : null

    try {
        let res = await fetch(api_url, {
            method: method_name,
            body: msg_body,
            headers: {
                "content-type": "application/json"
            }
        })
        if (!res.ok) {
            let err = res.error | 'something went wrong'
            throw new Error(err)
        } else {
            return res.json()
        }
    } catch (err) {
        cl(err)
    }
    finally {
        userform.reset()
    }
}

async function onusersubmit(eve) {
    eve.preventDefault()

    let Username = findUsercontrol.value.trim();

    let userName_url = `${base_url}/${Username}`
    let userrepositry_url = `${userName_url}/repos?per_page=10`


    let promiseArr = [
        makeApiCall(userName_url, 'GET'),
        makeApiCall(userrepositry_url, 'GET')
    ]

    let [user_obj, user_repo_arr] = await Promise.all(promiseArr)
    cl(user_obj)
    cl(user_repo_arr)
    repoocreatetemp(user_obj, user_repo_arr)
}

//tempating

function repoocreatetemp(obj, arr) {
    cl(arr)
    cl(obj)

    let result = ` <div class="col-md-6">

                <div class="card-custom d-flex justify-content-between">
                    <div>
                        <div class="avatar">
                        <img src="${obj.avatar_url}">
                        </div>

                    <div class="info">
                        <h2>${obj.name}</h2>
                        <p>${obj.login}</p>

                        <div class="stats">
                            <div><span>Followers</span><br><strong>${obj.followers}</strong></div>
                            <div><span>Following</span><br><strong>${obj.following}</strong></div>
                            <div><span>Repositry</span><br><strong>${obj.public_repos}</strong></div>
                        </div>
                    </div>
                    <div>
                    </div>

                        <div class="repos">
                            <ul>${createlink(arr)}</ul>
                        </div>
                    </div>
                </div>

            </div>
        </div>`

    userContainer.innerHTML = result;
}

function createlink(arr) {
    let result = '';
    arr.forEach(f => {
        result += `<li><a href="${f.html_url}" target="_blank">${f.name}</a></li>`
    })
    return result;
}

userform.addEventListener('submit', onusersubmit)