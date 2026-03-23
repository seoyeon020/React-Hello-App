import React, { Component } from 'react';
import PropTypes from 'prop-types';
import './MyComponent.css';

//Class 형태의 컴포넌트 
class MyComponent extends Component {
    //컴포넌트 내부에 상태변수를 포함하는 state 객체선언 
    state = {
        value: 0,
        message: '',
        username: '',
        isValid: false,
        messageArr: ['Angular', 'React', 'Vue', 'Ember']
    };
    //Event Handler 함수선언
    handleDecrement = () => {
        this.setState({
            value: this.state.value -1
        });
    };

    handleChange = (e) => {
        this.setState({
            [e.target.name]: e.target.value
        });
    };

    //입력하고 엔터치면 다음 입력창으로 커서가 움직이게 하는것 
    handleEnter = (e) => {
        const {messageArr, message} = this.state;
        //Enter key 체크 
        if(e.keyCode === 13) {
            this.setState({
                isValid: true,
                messageArr: [...messageArr, message], //리스트에 입력한 값이 들어감 
                //첫번째 message Input 필드 초기화 
                message: ''
            });
            //DOM에 직접 접근 
            this.myUsername.focus();
        }
    }

    //메서드 오버라이딩 
    render() {
        //Destructuring Assignment 변수선언 
        const {name, age} = this.props;
        const {value, message, username, isValid, messageArr} = this.state;
        const {handleDecrement, handleChange, handleEnter} = this;
        const messageList = messageArr.map((msg,idx) => (<li key={idx}>{msg}</li>));

        return (
            <div>
                <h2>클래스 형태의 컴포넌트</h2>
                <h3>Hello!! {name} {age}</h3>
                <p>상태변수 value = {value}</p>
                <button onClick={() => (
                    this.setState({
                        value: value + 1
                    })
                )}>증가</button>
                <button onClick={handleDecrement}>감소</button>
                <br/>
                <p>상태변수 message = {message}</p>
                <input name="message" value={message} 
                    onChange={handleChange} onKeyDown={handleEnter}/>
                <br />
                <ul>
                    {messageList}
                </ul>
                <p>상태변수 username = {username}</p>
                <input name="username" value={username} onChange={handleChange}
                    className={isValid ? 'success':'failure'}
                    //isValid가 true면 success, false면 failure 
                    //css에 success와 failure 색을 다르게 적용함 
                    ref={(ref) => this.myUsername = ref}
                />
                
            </div>
        );
    }
} //class 끝난 뒤에 넣어줌 
MyComponent.defaultProps= {
    name: '기본이름',
    age: 100
};
MyComponent.propTypes= {
    //name props 타입을 문자열로 설정함
    name: PropTypes.string, 
    //age props 타입을 숫자타입으로 설정하고 필수 Props
    age: PropTypes.number.isRequired 
}
export default MyComponent;